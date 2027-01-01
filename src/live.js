// Everything that talks to AI Connect. The rest of the site only knows the functions below.
// Without a site key the site runs as a scripted demo, and `on` is false.
import { AiConnect, answeringState, failureCodeOf, finalAnswer, runConversation } from '@tensorpass/aiconnect'

const siteKey = import.meta.env.VITE_TENSORPASS_SITE_KEY
export const on = Boolean(siteKey)
const client = on ? new AiConnect({ siteKey }) : null

// One answer may take this long before the visitor gets their screen back
const ANSWER_MS = 90_000
const TURNS = 6

/** What the page shows of the connection: who answers, and how many free answers are left (null while unknown). */
export function status() {
  const s = client.state
  const free = s.status === 'noWallet' ? s.free : undefined
  return {
    phase: s.status,
    can: answeringState(s) !== null,
    account: s.status === 'connected' ? s.providerName : '',
    left: free ? free.left : null,
    ended: free?.ended,
    problem: s.signInFailure?.message || (s.status === 'error' ? s.message : ''),
  }
}

export const subscribe = fn => client.subscribe(() => fn(status()))
export const ready = () => client.settledState()
// Both must run from the visitor's click, so the browser lets the sign in window open
export const signIn = () => client.signIn('tensorpass')
export const useWallet = provider => client.connect({ provider })
export const cancel = () => client.cancelSignIn()
export const leave = () => client.disconnect()
export const hasWallet = () => client.walletHost !== null
export const walletRoute = () => client.walletRoute
// The page reloads once the extension is added, and the question comes back as a draft
export const reloadWith = question => { if (question) client.carryQuestion(question); client.reloadForWallet() }
export const onDraft = fn => client.onCarriedQuestion(fn)

const RULES = `You are the trip assistant of Travel Buddies, a website that plans trips in Indonesia day by day.
Answer in the language of the visitor's question, in plain text without markdown, in at most 60 words.
Only help with this trip: the plan, places, food, transport, weather, packing and costs.
Do not ask questions back. Make a sensible choice and say what you assumed.
To change the plan, call propose_day_change once, for one day. The visitor sees your proposal and decides, so never say the plan has changed.
Only suggest real places that fit in one day near the area of the trip, in an order that saves travel time.
The prices on this site are examples. Do not state a price, an opening hour or a booking as certain.`

const TOOL = {
  name: 'propose_day_change',
  title: 'Propose a change to one day',
  description: 'Shows the visitor a new version of one day of their trip, with buttons to accept or decline it. It changes nothing by itself.',
  annotations: { readOnlyHint: true },
  inputSchema: {
    type: 'object',
    additionalProperties: false,
    required: ['day', 'title', 'stops'],
    properties: {
      day: { type: 'integer', minimum: 1, description: 'The number of the day to change' },
      title: { type: 'string', description: 'A short name for the day, at most 4 words, such as "Temples"' },
      cheaper: { type: 'boolean', description: 'True when the day uses simpler food and shared transport to cost less' },
      stops: {
        type: 'array', minItems: 3, maxItems: 3, description: 'Exactly 3 stops, in order of time. Keep the stops that do not change.',
        items: {
          type: 'object',
          additionalProperties: false,
          required: ['time', 'place', 'note'],
          properties: {
            time: { type: 'string', description: '24-hour time, such as 08:30' },
            place: { type: 'string', description: 'Name of the place, or "Lunch in <area>" for a meal' },
            note: { type: 'string', description: 'A tip of at most 5 words' },
          },
        },
      },
    },
  },
}

// Text from the model ends up in the page, so it loses the characters that could become markup
const clean = (v, max) => String(v ?? '').replace(/<[^>]*>/g, '').replace(/[<>&"`]/g, '').replace(/'/g, '’').replace(/\s+/g, ' ').trim().slice(0, max)

/** Checks a proposal of the model. Returns { day, title, cheaper, stops } or a sentence that tells the model what to fix. */
export function readProposal(args, days) {
  const day = Number(args?.day)
  if (!Number.isInteger(day) || day < 1 || day > days) return `This trip has days 1 to ${days}.`
  const title = clean(args.title, 40)
  if (!title) return 'Give the day a title.'
  if (!Array.isArray(args.stops) || args.stops.length !== 3) return 'Give exactly 3 stops.'
  const stops = args.stops.map(s => [clean(s?.time, 5).padStart(5, '0'), clean(s?.place, 48), clean(s?.note, 48)])
  if (stops.some(s => !/^([01]\d|2[0-3]):[0-5]\d$/.test(s[0]))) return 'Write each time as HH:MM.'
  if (stops.some(s => !s[1])) return 'Give every stop a place.'
  if (stops.some((s, i) => i && s[0] <= stops[i - 1][0])) return 'Put the stops in order of time.'
  return { day, title, cheaper: args.cheaper === true, stops }
}

/** Sends one question. Resolves to { text, proposal }, and rejects with an error that `failure` explains. */
export async function ask({ question, trip, places, history, onText }) {
  const connection = answeringState(await client.settledState())
  if (!connection) throw Object.assign(new Error('No AI answers this page'), { code: 'free_used' })
  let proposal = null
  const tools = {
    listTools: async () => [TOOL],
    callTool: async (name, args) => {
      if (name !== TOOL.name) return 'There is no such tool.'
      const r = readProposal(args, trip.days.length)
      if (typeof r === 'string') return `Not shown. ${r}`
      proposal = r
      return 'The visitor now sees this proposal with buttons to accept or decline. Say in one or two sentences what is different and why.'
    },
  }
  const past = history.slice(-TURNS).flatMap(m => [{ role: 'user', content: m.q }, { role: 'assistant', content: m.a }])
  const added = await runConversation({
    session: connection.session,
    messages: [{ role: 'system', content: `${RULES}\nWhen you pick one of these places, write its name exactly like this: ${places.join(', ')}. Other real places are welcome too.\n\nThe trip now:\n${JSON.stringify(trip)}` }, ...past, { role: 'user', content: question }],
    tools,
    maxSteps: 4,
    signal: AbortSignal.timeout(ANSWER_MS),
    onText,
    onToolCall: () => onText(null),
  })
  const text = (finalAnswer(added)?.content || '').replace(/\*\*|^#+ /gm, '').trim()
  return { text, proposal }
}

const WORDS = {
  free_used: 'You have used your free answers.',
  free_refused: 'Free answers are not available in this browser.',
  free_busy: 'The free answers are paused for now.',
  free_week_used: 'You have used the free answers of your TensorPass account for this week. Connect ChatGPT or Claude to keep asking.',
  plan_inactive: 'Your TensorPass account has no active plan. Connect ChatGPT or Claude to keep asking.',
  plan_budget_spent: 'You have used your TensorPass plan for this month. Connect ChatGPT or Claude to keep asking.',
  account_signed_out: 'Your account was signed out. Connect it again to keep asking.',
  account_no_credit: 'Your AI account has no credit left.',
  account_limit: 'Your AI account reached its limit for now. Try again later.',
  provider_down: 'The AI is not answering right now. Try again in a moment.',
  provider_unreachable: 'We could not reach the AI. Check your connection and try again.',
  wallet_locked: 'AI Wallet is locked. Unlock it and try again.',
  site_declined: 'AI Wallet did not allow this site.',
}
const CONNECT = ['free_used', 'free_busy', 'free_refused', 'free_week_used', 'plan_inactive', 'plan_budget_spent', 'account_signed_out', 'account_no_credit', 'site_not_connected']

/** Words for an error, and whether the way on is to connect an account. */
export function failure(error) {
  const code = failureCodeOf(error)
  const late = error?.name === 'TimeoutError' || error?.name === 'AbortError'
  return {
    connect: CONNECT.includes(code),
    text: late ? 'The AI took too long to answer.' : WORDS[code] || 'The AI could not answer this time.',
  }
}
