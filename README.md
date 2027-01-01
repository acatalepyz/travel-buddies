# Travel Buddies

A travel website for Indonesia. You pick a place, the number of days and a budget, and get a plan for each day. Then you can ask an AI to change it, through [AI Connect](https://github.com/tensorpass/aiconnect) by TensorPass.

Live site: https://acatalepyz.github.io/travel-buddies/

Case study, with the problems found and the design decisions: https://acatalepyz.github.io/travel-buddies/case-study/

This is a portfolio project, not a real travel service.

## How it uses AI Connect

The site has no AI account and no server of its own. It uses the headless package, `@tensorpass/aiconnect`, with its own interface. All calls are in [`src/live.js`](src/live.js).

- **Free answers first.** Planning never uses the AI. A free answer is used only when a visitor asks a question on the trip page.
- **The AI proposes, the visitor decides.** The model calls one tool, `propose_day_change`. The day changes only after "Use this plan".
- **Connecting comes after the value.** When the free answers run out, the trip stays on screen, and the visitor can sign in with TensorPass or connect ChatGPT or Claude. The question they were asking is sent once they are connected.
- **Doubts are answered for free.** "Who pays for the AI?" and "Does this site see my password?" have written answers, so they still work when no free answers are left.

## Run it

```sh
npm install
npm run dev
```

`npm run dev` has no site key, so it runs as a scripted demo: the answers are written in advance, and no AI is called.

For real answers, make a site key at [plan.tensorpass.app/sites](https://plan.tensorpass.app/sites), copy `.env.example` to `.env.local` and put the key there. The key of the live site is in `.env.production`. A site key is public by design, because it works only on its own domain and on localhost.

## Put it online

`.github/workflows/pages.yml` builds the site and puts it on GitHub Pages.

1. In Settings, Pages, choose "GitHub Actions" as the source.
2. Put the site key of your own domain in `.env.production`.
3. Push to `main`.

## What is not real

Prices, travel times and reviews are examples. Opening hours and prices are not checked with the places. Lunch spots on the map are approximate.

## Credits

- Photos: Creative Commons (CC BY and CC BY-SA). The photographer, licence and source of each one are in `src/data.js` and on the site under "Photo credits".
- Maps: © OpenStreetMap contributors, through Overture Maps. Relief from Mapzen terrain tiles.
- Fonts: Playfair Display and Hanken Grotesk, SIL Open Font License.
- The ChatGPT and Claude logos belong to OpenAI and Anthropic. They only name the account a button connects.
