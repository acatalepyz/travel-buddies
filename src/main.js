import './style.css'
import {P,MN,X,PX,GAL,NOTE,STOP,KIND,LIKE,CAP,CARD,FAQ,LOC,AREA,FIND,REV} from './data.js'
import * as live from './live.js'

const $=i=>document.getElementById(i),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID'),esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const day=p=>p.c.reduce((a,b)=>a+b)*1000;
const pic=(k,at,alt=1)=>{const p=PX[k];return `<img src="ph/${k}.webp" width="${p[0]}" height="${p[1]}" alt="${alt?p[2]:''}"${at?` style="object-position:${at}"`:''}>`};
const credit=k=>{const p=PX[k];return `${p[2]}. Photo by <a href="${p[5]}" target="_blank" rel="noopener">${esc(p[3])}</a>, <a href="https://creativecommons.org/licenses/${p[4]}/" target="_blank" rel="noopener">CC ${p[4].replace('/',' ').toUpperCase()}</a>, cropped.`};
const MAX=3,W=[.95,1.2,.85,1.05,.95],KEY='trip-demo-2';
const S0={to:'Yogyakarta',bud:'2.000.000',days:3,left:3,acct:'',trip:null,trips:{},chat:{}};
let st={...S0},busy=0,pending=null,talk=0,wait=null,shown=P[0];
// What AI Connect says of this visitor, when the site has a key
let L=live.on?live.status():null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
// t.own holds the days the live AI wrote, by position
const daysOf=t=>(t.ord||[0,1,2,3,4]).map((i,k)=>(t.own&&t.own[k])||P1(t.id).d[i]);
const nd=n=>n+(n>1?' days':' day'),P1=id=>P.find(p=>p.id===id);
const share=(t,i)=>Math.round(day(P1(t.id))*W[i]*t.n/W.slice(0,t.n).reduce((a,b)=>a+b)/5000)*5000;
const base=(t,i)=>i<t.n-1?share(t,i):day(P1(t.id))*t.n-Array.from({length:t.n-1},(_,k)=>share(t,k)).reduce((a,b)=>a+b,0);
const cost=(t,i)=>Math.round(base(t,i)*(t.cut[i]?.7:1)/5000)*5000;
const total=t=>Array.from({length:t.n},(_,i)=>cost(t,i)).reduce((a,b)=>a+b);
const mk=(id,n,bud)=>({id,n,bud,cut:[0,0,0,0,0],late:[0,0,0,0,0]});
const later=(h,k)=>String(+h.slice(0,2)+k).padStart(2,'0')+h.slice(2);
const chg=(t,i)=>t.cut[i]||t.late[i]?`<p class="note">Changed: ${[t.cut[i]&&'cheaper food and shared transport',t.late[i]&&`starts ${t.late[i]} h later`].filter(Boolean).join(', ')}</p>`:'';
const dayPic=(id,i)=>PH[id][i]?pic(PH[id][i]):`<img src="maps/${id}-d${i+1}.webp" width="960" height="740" alt="Map of day ${i+1}"><span>Map © OpenStreetMap</span>`;
const dayList=t=>daysOf(t).slice(0,t.n).map((d,i)=>`<li><span class="when">Day ${i+1}</span><article class="dcard"><div class="pic">${dayPic(t.id,i)}</div><div class="tx"><h3>${d[0]}</h3>${chg(t,i)}<ol class="plan-l">${d.slice(1).map(s=>`<li><time>${later(s[0],t.late[i])}</time><span>${s[1]}<small>${s[2]}</small></span></li>`).join('')}</ol><p class="tot">About <b>${rp(cost(t,i))}</b> / person</p></div></article></li>`).join('');

// Sample cost of one stop: a meal, a ticket, or nothing. The rest of the day is stay, transport and other meals.
const MEAL=/^(lunch|early dinner|seafood|coffee)|ujung/i,FREE=/ridge|malioboro|market|walk|kidul|back to|drive|sunset|swim|sands|cemoro|kotagede|^mas$|celuk|kaliurang|waringin/i;
const stopCost=(t,i,n)=>n==='Lunch on the boat'?-1:MEAL.test(n)?Math.round(P1(t.id).c[1]*(t.cut[i]?.38:.55)/5)*5000:FREE.test(n)?0:Math.round(P1(t.id).c[3]*.5/5)*5000;
const KNOWN=new Set(P.flatMap(p=>p.d.flatMap(d=>d.slice(1).map(s=>s[1]))));
const costTxt=c=>c<0?'Included':c?rp(c):'Free',stopTxt=(t,i,n)=>KNOWN.has(n)||MEAL.test(n)?costTxt(stopCost(t,i,n)):'Price not checked';
// Home day cards: days that have a photo. The others show a piece of the map.
const PH={yog:['malioboro','yog-prambanan'],ubu:[,,'ubu-lake'],bro:[,'crater'],baj:[,'baj-main']};
const part=h=>{const k=+h.slice(0,2);return k<6?'Before sunrise':k<11?'Morning':k<14?'Midday':k<17?'Afternoon':'Evening'};
// The photo of every stop, as [photo, what it shows when that is not the stop itself]. No photo repeats while there are others.
const DISH=/lunch|dinner|breakfast|brunch|food|seafood|warung|resto|caf[eé]|coffee|kopi|ujung/i;
const ownPhoto=n=>{if(STOP[n])return[STOP[n],NOTE[n]||''];const l=n.toLowerCase(),k=DISH.test(n)?'':Object.keys(STOP).find(x=>!DISH.test(x)&&l.includes(x.toLowerCase()));return k?[STOP[k],CAP[STOP[k]]||'']:null};
const shots=t=>{const d=daysOf(t).slice(0,t.n).map(x=>x.slice(1)),out=d.map(x=>x.map(s=>ownPhoto(s[1]))),used=new Set(out.flat().filter(Boolean).map(x=>x[0])),L=LIKE[t.id];
 d.forEach((x,i)=>x.forEach((s,j)=>{if(out[i][j])return;const n=s[1],f=DISH.test(n),kind=KIND.find(k=>k[1].test(n)&&L[k[0]]),
  l=f?[...(/seafood|fish|ikan/i.test(n+s[2])?['ikan']:[]),...L.meal]:[...(kind?L[kind[0]]:[]),...L.any];
  const k=f&&l[0]==='ikan'?'ikan':l.find(y=>!used.has(y))||l[0];used.add(k);out[i][j]=[k,CAP[k]]}));return out};
const tripDays=(t,sh=shots(t))=>daysOf(t).slice(0,t.n).map((d,i)=>`<article class="day" aria-labelledby="d${i}"><div class="dh3"><h2 id="d${i}">Day ${i+1}: ${d[0]}</h2><span class="dcost">About <b>${rp(cost(t,i))}</b> / person</span></div>${chg(t,i)}<ol class="slots">${d.slice(1).map((s,j)=>{const [k,c]=sh[i][j],h=later(s[0],t.late[i]);return `<li><p class="tm"><b>${part(h)}</b> <time>${h}</time></p><div class="stop"><div class="pic">${pic(k)}${c?`<span>Photo: ${c}</span>`:''}</div><div class="tx"><h3>${s[1]}</h3><p class="s">${s[2]}</p><p class="un"><span>${stopTxt(t,i,s[1])}</span>${gmap(t,d,j)}</p></div></div></li>`}).join('')}</ol></article>`).join('');

/* Home */
$('opts').innerHTML=P.map(p=>`<option value="${p.n}">`).join('');
const cur=()=>P.find(p=>p.n.toLowerCase()===$('to').value.trim().toLowerCase()),bud=()=>+$('bud').value.replace(/\D/g,'');
$('cards').innerHTML=P.map(p=>`<button type="button" class="place" data-id="${p.id}"><span class="pic">${pic(...CARD[p.id],0)}</span><span class="cap"><b>${p.n==='Ubud'?'Ubud, Bali':p.n}</b><span class="pr"><span class="fr">From </span><strong>${rp(day(p))}</strong> / day</span></span></button>`).join('');
const demo=mk('yog',3,0);$('sd').innerHTML=dayList(demo);
// Live, the count comes from TensorPass and is unknown (null) until the first answer
const dots=()=>st.left===null?'':Array.from({length:MAX},(_,i)=>`<i class="${i<st.left?'on':''}"></i>`).join('');
const leftTxt=()=>live.on?(st.acct?`Answers come from your ${st.acct} account`:L.phase==='checking'?'Checking for free answers':!L.can?(L.ended?'No free AI answers left':'No AI account connected'):st.left===null?'Free AI answers available':`${st.left} free AI answer${st.left===1?'':'s'} left`):st.acct==='TensorPass'?`${st.left} free answer${st.left===1?'':'s'} left this week`:st.acct?`Using your ${st.acct} plan`:st.left?`${st.left} free AI answer${st.left>1?'s':''} left`:'No free AI answers left';
function draw(){
 const p=cur();if(p)shown=p;const q=shown;
 $('days').textContent=nd(st.days);$('less').disabled=st.days<2;$('more').disabled=st.days>4;
 $('kp').innerHTML=GAL[q.id].slice(0,3).map(k=>pic(k)).join('');$('kt').textContent='Before you go to '+q.n;$('kd').textContent=X[q.id][1];
 const m=q.rain.indexOf(Math.min(...q.rain));
 $('facts').innerHTML=[['Driest month',MN[m],`The easiest time to walk around, with about ${q.rain[m]} rainy days`],['From Jakarta',q.t,'Door to door, so keep your first day light'],[`Est. budget (${nd(st.days)})`,rp(total(mk(q.id,st.days,0))),'Per person, with stay, food, transport and tickets']].map(x=>`<div><dt>${x[0]}<span class="s">${x[2]}</span></dt><dd>${x[1]}</dd></div>`).join('');
}
const keep=()=>{st.to=$('to').value;st.bud=$('bud').value;save()};
const err=(i,m)=>{$(i+'E').textContent=m;$(i).setAttribute('aria-invalid',!!m)},clear=()=>{err('to','');err('bud','')};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toForm=f=>{$('f').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});$(f||'to').focus({preventScroll:true})};
function pick(n,d){$('to').value=n;if(d)st.days=d;clear();$('picked').textContent=`${n} is in your plan. Set your days and budget next.`;draw();keep();toForm('more')}
$('less').onclick=()=>{st.days--;draw();keep()};$('more').onclick=()=>{st.days++;draw();keep()};
$('to').oninput=()=>{err('to','');$('picked').textContent='';draw();keep()};
$('bud').oninput=e=>{const n=bud();e.target.value=n?Math.min(n,999999999).toLocaleString('id-ID'):'';err('bud','');keep()};
$('use').onclick=()=>pick('Yogyakarta',3);
const can=()=>live.on?L.can||L.phase==='checking':st.left>0||(st.acct&&st.acct!=='TensorPass'),spend=()=>{if(!st.acct||st.acct==='TensorPass')st.left--};
// Ready-made plans, no AI involved. Each place keeps its own changes, so people can compare places freely.
const useTrip=(id,n,b)=>{const o=st.trips[id]||mk(id,n,b);if(o.n!==n)lapse(id);st.trip={...o,n,bud:b};st.trips={...st.trips,[id]:st.trip};save()};
function plan(){useTrip(cur().id,st.days,bud());$('picked').textContent='';keep();location.hash='trip';route()}
$('f').onsubmit=e=>{e.preventDefault();if(busy)return;const p=cur();clear();
 if(!p){err('to',$('to').value.trim()?'This demo covers Yogyakarta, Ubud, Mount Bromo and Labuan Bajo.':'Type a place, or pick one below.');$('to').focus();return}
 if(!bud()){err('bud','Add a budget, for example 2.000.000.');$('bud').focus();return}
 plan()};

/* Trip page */
const at=(x,y)=>`left:${x/4.8}%;top:${y/3.7}%`;
const gmap=(t,d,j)=>{const s=d[j+1],eat=/^(lunch|early dinner|coffee)/i.test(s[1])&&s[1]!=='Lunch on the boat',near=d[j?j:2][1];
 const q=(eat?'restaurants near '+(FIND[near]||near):s[1]==='Lunch on the boat'?'Kanawa Island':FIND[s[1]]||s[1])+', '+AREA[t.id];
 return `<a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}" aria-label="${eat?'Find food for '+s[1]:'Open '+s[1]} in Google Maps">${eat?'Find food nearby':'Google Maps'}</a>`};
// Icons say what each idea changes: the price, the start time, the food
const ICON={cheap:'<path d="M3 10.500V4a1 1 0 0 1 1-1h6.500L18 10.500 10.500 18 3 10.500Z"/><circle cx="7" cy="7" r="1.200"/>',later:'<circle cx="10" cy="10" r="7.500"/><path d="M10 5.500V10l3 2"/>',food:'<path d="M4.500 2.500v4a2.500 2.500 0 0 0 5 0v-4M7 2.500v15M14.500 17.500v-15c-2 1-3 3.500-3 6.500 0 1.500 1 2.500 3 2.500"/>',swap:'<path d="M3 7h13l-3.500-3.500M17 13H4l3.500 3.500"/>'};
const chips=t=>{const k=Math.min(2,t.n);return[['cheap',`Make day ${k} cheaper`],t.n<5?['swap',`Find another plan for day ${k}`]:['later','Start day 1 later'],['food','Recommend places to eat']]};
function sideMap(t){const p=P1(t.id),[[n,x,y],...o]=LOC[t.id];return `<section class="loc" aria-labelledby="lh"><h2 id="lh">Where it is</h2><div class="map"><img src="maps/${t.id}-loc.webp" width="960" height="740" alt="Map of the area around ${n}"><i class="ring" style="${at(x,y)}"></i><svg class="mark" style="${at(x,y)}" width="28" height="36" viewBox="0 0 28 36" aria-hidden="true"><path d="M14 35C8 26 1 21 1 13.500a13 13 0 0 1 26 0C27 21 20 26 14 35Z" fill="#1D1E12" stroke="#fff" stroke-width="2"/><circle cx="14" cy="13.500" r="4.500" fill="#fff"/></svg><b class="big" style="${at(x,y)}">${n}</b>${o.map(q=>`<b style="${at(q[1],q[2])}">${q[0]}</b>`).join('')}<a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></div><p class="un"><span class="s">About ${p.t} from Jakarta, door to door</span><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(AREA[t.id])}">Open in Google Maps</a></p></section>`}
const reviews=t=>`<section class="revs" aria-labelledby="rh"><div class="rt"><h2 id="rh">Reviews</h2></div><ul>${REV[t.id].map((r,i)=>`<li${i?'':' class="rtop"'}><div class="rp">${pic(r[0])}</div><div><p class="q">${r[1]}</p><p class="s">${r[2]}</p></div></li>`).join('')}</ul></section>`;
// The conversation of each trip: {q,a,fx} plus c for a changed day, er for a failed request, tips for ideas to try
const log=()=>(st.chat[st.trip.id]=st.chat[st.trip.id]||[]);
// A plan the AI suggested lapses once the trip it was made for has changed
const lapse=id=>(st.chat[id]||[]).forEach(m=>{if(m.p){m.p=null;m.st='old'}});
const tell=m=>{log().push(m);if(log().length>30)log().shift();$('live').textContent=m.er||m.a};
const ideas=t=>`<div class="ideas" role="group" aria-label="Ideas to ask">${chips(t).map(c=>`<button type="button" class="idea" data-ask="${c[1]}"><span>${c[1]}</span><svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[c[0]]}</svg></button>`).join('')}<button type="button" class="idea" data-free="0"><span>${FAQ[0][0]}<small>Free to ask</small></span><svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.500"/><path d="M7.800 8a2.200 2.200 0 1 1 3.200 2c-.7.400-1 .8-1 1.500M10 14v.1"/></svg></button></div>`;
const DONE={yes:'Added to your plan.',no:'You kept your current plan.',old:'This suggestion was not used.'};
const offer=(m,i)=>{const c=m.c;return `<div class="of"><div class="ot">${c.k?pic(c.k):''}<div><h3>Day ${c.i+1}: ${c.t}</h3><p class="s">${c.s}</p></div></div><ol>${c.l.map(x=>`<li><time>${x[0]}</time> ${x[1]}</li>`).join('')}</ol>${m.p?`<div class="ob"><button type="button" class="btn" data-yes="${i}">Use this plan</button><button type="button" class="link" data-no="${i}">Keep my current plan</button></div>`:`<p class="od">${DONE[m.st]}${m.st==='yes'?` <button type="button" class="link" data-day="${c.i}">See day ${c.i+1}</button>`:''}</p>`}</div>`};
const msg=(m,i,a)=>{const end=i===a.length-1;return `<li>${m.q?`<p class="me"><span class="vh">You asked: </span>${esc(m.q)}</p>`:''}<div class="re">${m.er?`<p class="er">${esc(m.er)}</p>`:m.a?`<p>${esc(m.a)}</p>`:`<p class="s">${m.w}</p>`}${m.c&&m.c.l?offer(m,i):''}${m.tips&&end&&can()?`<div class="tips">${chips(st.trip).map(c=>`<button type="button" class="btn" data-ask="${c[1]}">${c[1]}</button>`).join('')}</div>`:''}${m.fx?`<p class="fx">${m.fx}</p>`:''}${end&&m.er?'<button type="button" class="btn" data-retry>Try again</button>':''}</div></li>`};
// Questions with a ready answer: one click, never uses a free answer
// Free questions sit inside the conversation. They leave once the visitor asks something else, and return when the free answers run out
const freeQ=()=>{const m=log(),seen=m.map(x=>x.a),l=FAQ.map((f,i)=>[f[0],i]).filter(f=>!seen.includes(FAQ[f[1]][1])).filter(f=>m.length||!can()||f[1]).slice(0,3);return l.length&&!wait&&(!can()||m.every(x=>FAQ.some(f=>f[1]===x.a)))?`<div class="fq" role="group" aria-labelledby="fql"><p class="s" id="fql">Free to ask, no answer used</p><div>${l.map(f=>`<button type="button" class="fb" data-free="${f[1]}">${f[0]}</button>`).join('')}</div></div>`:''};
// The logos belong to OpenAI and Anthropic. They only name the account a button connects
const LOGO={ChatGPT:['currentColor','M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z'],Claude:['#D97757','M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z']};
const own2=Object.keys(LOGO).map(n=>`<button type="button" class="btn line" data-ext="${n}"><svg width="20" height="20" viewBox="0 0 24 24" fill="${LOGO[n][0]}" fill-rule="${n==='Claude'?'nonzero':'evenodd'}" aria-hidden="true"><path d="${LOGO[n][1]}"/></svg>Use ${n}</button>`).join('');
const OUT={free_busy:'The free answers are paused',free_refused:'Free answers are not available here'};
const outTitle=()=>(L&&OUT[L.ended])||(L&&!L.ended?'Connect an account to ask the AI':'You have used your free answers');
const outBox=()=>`<section class="out" aria-labelledby="oth"><h3 id="oth">${outTitle()}</h3><p>Your plan is saved. Pick an account to keep asking the AI.</p><div class="way"><button type="button" class="btn" data-acct="TensorPass">Continue with TensorPass</button><p class="s">5 free answers a week</p></div><div class="way"><div class="pair">${own2}</div><p class="s">Uses the plan you already have</p></div><p>Or <button type="button" class="link" data-edit>change place or days</button>, always free.</p></section>`;
const talkHtml=()=>{const a=[...log(),...(wait?[wait]:[])],none=!can()&&!wait;return `<div class="ah"><h2 id="ahh">Ask about this trip</h2><button type="button" class="x" data-hush aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4.500 4.500l11 11M15.500 4.500l-11 11"/></svg></button></div><div class="log" id="log" tabindex="0" role="region" aria-labelledby="ahh">${a.length?`<ol>${a.map(msg).join('')}</ol>`:none?'':`<p class="s">Ask for a change or a tip. Nothing in your plan changes until you say yes.</p>${ideas(st.trip)}`}${none?outBox():''}${freeQ()}</div>`};
const barHtml=n=>{const see=`<button type="button" class="link" data-talk>${n?'See conversation':'Ask a free question'}</button>`;return !can()?`<div class="peek"><p class="s">${outTitle()}. Your plan is saved.</p>${see}<button type="button" class="btn" data-conn>Connect an account</button></div>`:n?`<div class="peek"><p class="s">${esc(log()[n-1].er||log()[n-1].a)}</p>${see}</div>`:ideas(st.trip)};
// On a phone the keyboard would cover the answer, so the focus goes to the conversation there.
const coarse=matchMedia('(pointer:coarse)').matches;
const show=()=>{drawTrip();const l=$('log');if(!l)return;const e=l.querySelector(':scope>ol>li:last-child');if(e)l.scrollTop=e.offsetTop-l.offsetTop-8;(coarse?l:$('q')).focus({preventScroll:true})};
const hush=()=>{talk=0;drawTrip();$('q').focus({preventScroll:true})};
const sync=()=>{$('to').value=P1(st.trip.id).n;st.days=st.trip.n;keep();draw()};
const setDays=n=>{lapse(st.trip.id);st.trip={...st.trip,n};st.trips={...st.trips,[st.trip.id]:st.trip};sync();drawTrip()};
function drawTrip(){
 const t=st.trip,n=t?log().length:0;document.body.classList.toggle('chat',!!(talk&&t));$('acct').innerHTML=st.acct?`Connected: ${esc(st.acct)}${live.on?' <button type="button" class="link" data-leave>Disconnect</button>':''}`:'';
 if(!t){$('tm').innerHTML=`<div class="none"><h1 id="th" tabindex="-1" style="font-size:48px">No trip here yet</h1><p class="lead">Tell us a place, your days and a budget, and your plan shows up on this page.</p><a class="btn" href="#home" style="display:flex;align-items:center;text-decoration:none">Plan a trip</a></div>`;return}
 const p=P1(t.id),tot=total(t),d=t.bud-tot,g=GAL[t.id];
 $('tm').innerHTML=`<div class="gal">${g.map((k,i)=>`<button type="button" class="ph" data-photo="${k}" aria-label="Open photo: ${PX[k][2]}">${pic(k)}</button>`).join('')}<div class="cap"><h1 id="th" tabindex="-1">${nd(t.n)} in ${p.n}</h1><p>${X[t.id][1]}</p></div><button type="button" class="btn all" data-photo="">See all photos</button></div>
<div class="adj"><div class="field"><label class="lab" for="tp">Place</label><select id="tp"${busy?' disabled':''}>${P.map(q=>`<option value="${q.id}"${q.id===t.id?' selected':''}>${q.n}</option>`).join('')}</select></div><div class="field"><span class="lab" id="tdl">Days</span><div class="step" role="group" aria-labelledby="tdl"><button type="button" data-n="-1" aria-label="One day less"${t.n<2||busy?' disabled':''}>−</button><output aria-live="polite">${nd(t.n)}</output><button type="button" data-n="1" aria-label="One day more"${t.n>4||busy?' disabled':''}>+</button></div></div><p class="s">Free to change, no AI used</p><div class="sum"><b>${rp(tot)}</b><span class="s">For one person, ${d?rp(Math.abs(d))+(d<0?' over':' under')+' your budget':'right on your budget'}</span></div></div>
<div class="tb"><div class="dlist">${tripDays(t)}</div><div class="side">${sideMap(t)}<div id="rv">${reviews(t)}</div></div></div>
<div class="ask${talk?' open':''}">${talk?talkHtml():barHtml(n)}
<form id="af" class="bar" novalidate><label for="q" class="vh">Ask the AI about this trip</label><input id="q" autocomplete="off" placeholder="Ask the AI about this trip" aria-describedby="qE qP"><button class="send" id="ab" aria-label="Ask AI"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 16.5V4M4.5 9.5 10 4l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></form><p class="err" id="qE" role="alert"></p>${st.acct?'':`<p class="priv" id="qP">${can()?'Sending uses 1 free answer. Free requests may be used to train AI, so leave out names and contact details.':'Sending asks you to connect an account first.'}</p>`}
<div class="un"><div class="quota"><b>${leftTxt()}</b>${st.acct?'':`<span class="dots" aria-hidden="true">${dots()}</span>`}</div></div></div>`;
 $('tp').onchange=e=>{useTrip(e.target.value,t.n,t.bud);sync();drawTrip();$('tp').focus()};
 $('af').onsubmit=e=>{e.preventDefault();ask($('q').value)}}
// Stand-in for the live AI: it matches words in the question, so it only knows the kinds of request below
const FOOD={yog:'gudeg, sate klathak and bakmi Jawa',ubu:'babi guling, bebek betutu and nasi campur',bro:'rawon, a dark beef soup',baj:'grilled fish by the harbour'};
const PACK={yog:'Light clothes that cover your knees for the temples, a hat, and shoes for stairs.',ubu:'A sarong for the temples, shoes with grip for the terraces, and a light rain jacket.',bro:'A warm jacket and gloves for the sunrise, a mask for the dust, and closed shoes.',baj:'Swimwear, sun protection, and shoes with grip for the Padar climb.'};
const STAY={yog:'Stay near Malioboro if you want to walk everywhere, or in Prawirotaman for quieter streets and small cafes.',ubu:'Stay near the palace to walk to the market and the dance, or around Tegallalang for rice field views.',bro:'Stay in Cemoro Lawang. It sits on the rim, so the sunrise drive is short.',baj:'Stay near the harbour. Boats leave early, and dinner is a short walk away.'};
const MOVE={yog:'Ride-hailing works well in the city. For the temples and the coast, hire a car with a driver for the day.',ubu:'Walk in the centre, and hire a car with a driver for the terraces and the lake temple.',bro:'You need a jeep for the Sea of Sand. It is usually booked through your guesthouse.',baj:'Everything in town is close. The islands need a boat trip, either shared or private.'};
function reply(q,t){
 const p=P1(t.id),m=p.rain.indexOf(Math.min(...p.rain));
 if(/rain|weather|dry|driest|best (month|time)|season/i.test(q))return `${MN[m]} is usually the driest month in ${p.n}, with about ${p.rain[m]} rainy days.`;
 if(/busy|crowd|quiet|queue/i.test(q)){const k=q.match(/day\s*(\d)/i),i=k&&k[1]<=t.n&&k[1]>0?k[1]-1:daysOf(t).slice(0,t.n).reduce((b,d,i,a)=>d[1][0]<a[b][1][0]?i:b,0),d=daysOf(t)[i][1];return `It is usually quieter early in the morning. Your day ${i+1} starts at ${later(d[0],t.late[i])} with ${d[1]}.`}
 if(/food|eat|restaurant|lunch|dinner|breakfast|cafe|coffee|hungry/i.test(q)){const l=daysOf(t).slice(0,t.n).flatMap((d,i)=>d.slice(1).filter(x=>MEAL.test(x[1])&&x[1]!=='Lunch on the boat').map(x=>`${x[1]} (day ${i+1})`));return `In ${p.n}, try ${FOOD[t.id]}. Meals already in your plan: ${l.join(', ')}. Each one links to food nearby.`}
 if(/hotel|stay|sleep|hostel|guesthouse|villa|where.*night/i.test(q))return STAY[t.id];
 if(/get around|transport|car\b|driver|scooter|motorbike|taxi|grab|gojek|jeep/i.test(q))return MOVE[t.id];
 if(/budget|total|how much/i.test(q))return `The whole trip is about ${rp(total(t))} for one person. The most expensive day is day ${Array.from({length:t.n},(_,i)=>i).reduce((a,b)=>cost(t,b)>cost(t,a)?b:a)+1}.`;
 if(/bring|wear|pack|clothes/i.test(q))return PACK[t.id];
 if(/how far|how long|get there|jakarta|flight/i.test(q))return `About ${p.t} from Jakarta, door to door.`}
function read(q,t){
 const m=q.match(/day\s*(\d)/i);let i=m?m[1]-1:-1;if(m&&(i<0||i>=t.n))return{no:`This trip has ${nd(t.n)}. Pick one of those.`};
 const n=JSON.parse(JSON.stringify(t));
 if(/undo|original|first plan|go back|bring back|old plan/i.test(q)){if(!n.cut.some(Boolean)&&!n.late.some(Boolean)&&!n.ord&&!n.own)return{no:'Your plan is still the first version. Nothing has changed yet.'};const f=mk(n.id,n.n,n.bud);if(i<0)i=Math.max(0,n.cut.findIndex((c,k)=>c||n.late[k]||(n.own&&n.own[k])||(n.ord&&n.ord[k]!==k)));return{n:f,say:'This brings back the first version of every day.',i,gratis:1}}
 if(/cheap|less money|save/i.test(q)){if(i<0)i=n.cut.findIndex((c,k)=>!c&&k<n.n);if(i<0||n.cut[i])return{no:'That is already the cheaper version.'};const a=cost(t,i);n.cut[i]=1;return{n,say:`Day ${i+1} can be ${rp(a-cost(n,i))} cheaper, with simpler food and shared transport. The stops stay the same.`,i}}
 if(/later|sleep in/i.test(q)){if(i<0)i=0;if(n.late[i]>1)return{no:`Day ${i+1} already starts two hours later.`};n.late[i]++;return{n,say:`Day ${i+1} can start an hour later. Every stop moves with it.`,i}}
 if(/alternativ|instead|swap|replace|different|something else|other (plan|option|place)|another (day|plan|option|idea|place)|change day/i.test(q)){if(i<0)return{no:'Which day should I change? Add the day number, for example "another plan for day 2".'};if(n.n>4)return{no:'All five day plans are already in this trip. Take a day off first, then ask again.'};const o=n.ord||[0,1,2,3,4],was=daysOf(t)[i][0];[o[i],o[n.n]]=[o[n.n],o[i]];n.ord=o;n.late[i]=0;return{n,say:`Here is another plan for day ${i+1}: "${daysOf(n)[i][0]}" instead of "${was}". Your other days stay the same.`,i}}
 if(/add|longer|extra|one more/i.test(q)){if(n.n>4)return{no:'Trips here go up to 5 days.'};n.n++;return{days:n.n}}
 if(/short|remove|fewer/i.test(q)){if(n.n<2)return{no:'A trip needs at least one day.'};n.n--;return{days:n.n}}
 const a=reply(q,t);if(a)return{a};
 return{soft:'I can\'t answer that one yet. The live AI is not connected, so for now I only know about food, hotels, transport, weather, crowds, packing and costs. You can also ask me to change a day, like these:'}}
const KNOW=[[/who pays|pay for|how much.*(ai|cost me)/i,0],[/password|log ?in|sign in/i,1],[/have to buy|subscription|do i need/i,2],[/what uses|free answer/i,3],[/run out/i,4],[/privacy|private|who can (read|see)|my data/i,5]];
function ask(q){
 if(busy)return;q=q.trim();
 if(!q){$('qE').textContent='Type what you want to change.';$('q').focus();return}
 const free=m=>{talk=1;tell({q,fx:'No free answer was used.',...m});save();show()};
 const f=KNOW.find(k=>k[0].test(q));if(f)return free({a:FAQ[f[1]][1]});
 const local=!live.on||/^(undo|(bring back|go back to|restore) .*(plan|version|trip))\b/i.test(q)||/^(add|remove) (a|one|1)( more)? day\b/i.test(q);
 if(!local){askLive(q);return}
 const r=read(q,st.trip);if(r.no)return free({a:r.no});if(r.soft)return free({a:r.soft,tips:1});
 if(r.gratis){const p=propose(r);return free({a:r.say,...p})}
 if(r.days){setDays(r.days);return free({a:`Your trip is now ${nd(r.days)}.`,fx:'Changing days is always free.'})}
 if(!can()){pending={q};connect();return}
 talk=1;busy=1;wait={q,w:r.a?'Looking that up. Your trip stays as it is.':`Looking for a plan for day ${r.i+1}. Nothing changes until you say yes.`};show();$('live').textContent=wait.w;$('ab').disabled=true;
 setTimeout(()=>{busy=0;wait=null;
  if(!navigator.onLine){tell({q,er:'You are offline. Your trip is unchanged and no free answer was used.'});show();return}
  spend();const own=st.acct&&st.acct!=='TensorPass',fx=own?'':st.left?'Used 1 free answer.':'That was your last free answer.';
  if(r.a){tell({q,a:r.a,fx});save();show();return}
  tell({q,a:r.say,fx,...propose(r)});save();show()},1400)}
// The live AI: it reads the trip and the last turns of the chat, and can only propose a change
const tripFor=t=>({place:P1(t.id).n,area:AREA[t.id],budget:rp(t.bud),examplePrice:rp(total(t)),days:daysOf(t).slice(0,t.n).map((d,i)=>({day:i+1,title:d[0],examplePrice:rp(cost(t,i)),stops:d.slice(1).map(s=>({time:later(s[0],t.late[i]),place:s[1],note:s[2]}))}))});
async function askLive(q){
 if(!can()){pending={q};connect();return}
 const t=st.trip,before=st.left,free=!st.acct;
 talk=1;busy=1;wait={q,w:'Reading your trip. Nothing changes until you say yes.'};show();$('live').textContent=wait.w;$('ab').disabled=true;
 let text='';
 const onText=d=>{text=d===null?'':text+d;const e=document.querySelector('#log>ol>li:last-child .re p');if(e)e.textContent=text||wait.w};
 const end=m=>{busy=0;wait=null;if(m)tell({q,...m});save();show()};
 try{
  const a=await live.ask({question:q,trip:tripFor(t),places:Object.keys(STOP).filter(n=>!DISH.test(n)&&P1(t.id).d.some(d=>d.some(s=>s[1]===n))),history:log().filter(m=>m.q&&m.a),onText});
  syncLive();
  const fx=!free||st.acct?'':st.left===0?'That was your last free answer.':st.left===before&&before!==null?'':'Used 1 free answer.';
  if(a.proposal)end({a:a.text||`Here is another plan for day ${a.proposal.day}.`,fx,...propose(withDay(t,a.proposal))});
  else if(a.text)end({a:a.text,fx});
  else end({er:'The AI sent an empty answer. Your trip is unchanged.'})
 }catch(error){
  syncLive();const f=live.failure(error);
  if(!navigator.onLine)end({er:'You are offline. Your trip is unchanged.'});
  else if(f.connect){end();pending={q};connect(f.text)}
  else end({er:`${f.text} Your trip is unchanged.`})}}
const withDay=(t,a)=>{const i=a.day-1,n=JSON.parse(JSON.stringify(t));n.own={...n.own,[i]:[a.title,...a.stops]};n.late[i]=0;n.cut[i]=a.cheaper?1:n.cut[i];return{n,i}};
const propose=r=>{lapse(r.n.id);const t=st.trip,d=daysOf(r.n)[r.i],a=cost(t,r.i),b=cost(r.n,r.i);return{p:r.n,c:{i:r.i,t:d[0],s:`About ${rp(b)} / person, ${a===b?'same as now':'now '+rp(a)}`,l:d.slice(1).map(x=>[later(x[0],r.n.late[r.i]),x[1]]),k:shots(r.n)[r.i][0][0]}}};
const decide=(i,yes)=>{const m=log()[i],p=m&&m.p;if(!p||busy)return;m.p=null;m.st=yes?'yes':'no';if(yes){st.trip={...p,bud:st.trip.bud};st.trips={...st.trips,[p.id]:st.trip}}save();const y=$('log').scrollTop;drawTrip();draw();$('log').scrollTop=y;$('live').textContent=DONE[m.st];(coarse?$('log'):$('q')).focus({preventScroll:true});if(yes)seeDay(m.c.i)};
const seeDay=i=>{const d=document.querySelectorAll('.day')[i];if(d)d.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'})};

/* Panels */
const D=$('dlg'),head=t=>`<div class="dh"><h2 id="dt">${t}</h2><button type="button" class="x" data-close aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4.500 4.500l11 11M15.500 4.500l-11 11"/></svg></button></div>`;
const qa=(a,o)=>a.map((f,i)=>`<details${i===o?' open':''}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
function open(html,c){D.className=c||'';$('dc').innerHTML=html;if(!D.open)D.showModal();D.scrollTop=0}
const faq=()=>open(head('Questions about the AI')+`<p class="s">Ready answers. Reading them never uses a free answer.</p><div>${qa(FAQ,0)}</div>`,'side-p');
// Every photo of the trip (or of the whole site) with its credit
function photos(k,all){const t=st.trip,l=all?Object.keys(PX):[...new Set([...GAL[t.id],...shots(t).flat().map(x=>x[0])])];
 open(head(all?'Photo credits':'Photos of '+P1(t.id).n)+`<div class="grid">${l.map(x=>`<figure data-fig="${x}">${pic(x).replace('<img','<img loading="lazy"')}<figcaption class="s">${credit(x)}</figcaption></figure>`).join('')}</div><p class="s credit">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, Overture Maps. Terrain: Mapzen.</p>`,'wide');
 const f=k&&D.querySelector(`[data-fig="${k}"]`);if(f)D.scrollTop=f.offsetTop-90}
const ua=navigator.userAgent,safari=/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(ua);
function connect(why){
 const wait=pending&&pending.q?` Once you connect, we carry on with "${esc(pending.q)}".`:'';
 open(head('Keep going with your own AI account')+`<p>${why&&L?esc(why):outTitle()+'.'} Your trip stays here, and planning is still free.${wait}</p><p class="err" id="cE" role="alert"></p>
<div class="opt"><h3>TensorPass</h3><p>Sign in on this page. You get 5 free answers a week.</p><button type="button" class="btn" data-acct="TensorPass">Continue with TensorPass</button></div>
<div class="opt"><h3>ChatGPT or Claude</h3><p>${safari?'Not available in Safari on Mac yet. Open this page in Chrome or Firefox to use them.':'Uses the plan you already have, nothing extra to buy. You install a free browser extension first.'}</p><div class="pair">${own2}</div></div>
<div>${qa(FAQ.slice(0,2),-1)}</div>${live.on?'':'<p class="s">Design demo. No real sign-in happens here.</p>'}`)}
// Live, a browser that cannot take the extension gets the way that works there instead
const extLive=n=>{
 const w=live.walletRoute(),q=pending&&pending.q,store=w.kind==='install';
 if(live.hasWallet()){linkWallet(n);return}
 const app=w.kind==='iphoneSafari'||w.kind==='iphoneBrowser'?w.appUrl:'https://play.google.com/store/apps/details?id=app.tensorpass.aiwallet';
 open(head('Connect '+n)+(store?`<p>AI Wallet is a free browser extension. It links your ${n} account to this site, and this site never sees your password.</p>${safari?'<p class="warn">AI Wallet is not ready for Safari on Mac yet. Open this page in Chrome or Firefox, or use TensorPass here.</p>':`<ol class="steps"><li><a class="link" href="${esc(w.url)}" target="_blank" rel="noopener">Add AI Wallet to your browser</a><small>It opens in a new tab</small></li><li>Sign in to ${n} inside AI Wallet</li><li>Come back here and press the button below</li></ol><button type="button" class="btn" data-reload="${n}">I have added it, connect ${n}</button>`}`
 :`<p>On a phone, your ${n} account connects through the free TensorPass app. This site never sees your password.</p><a class="btn app" href="${esc(app)}">Open the TensorPass app</a>`)+`<button type="button" class="btn" data-back>See the other options</button>`);
 const r=document.querySelector('[data-reload]');if(r)r.onclick=()=>live.reloadWith(q)};
const waiting=(t,p)=>open(head(t)+`<p role="status">${p}</p><button type="button" class="btn" data-stop>Cancel</button>`);
// A sign in ends in syncLive, where the new state of the connection arrives
let joining=0;
const signIn=()=>{joining=1;const go=live.signIn();waiting('Sign in to TensorPass','Finish signing in in the window that just opened. This page carries on by itself.');go.catch(()=>{})};
const linkWallet=n=>{joining=1;waiting('Connect '+n,'Allow this site in the AI Wallet window.');live.useWallet(n.toLowerCase()).catch(()=>{})};
function syncLive(){
 L=live.status();st.acct=L.account;st.left=L.left;save();
 if(joining&&L.phase==='connected'){joining=0;const p=pending;pending=null;if(D.open)D.close();draw();if(view!=='trip')return;talk=1;$('live').textContent=`You're connected with ${L.account}.`;save();show();if(p&&p.q)ask(p.q);return}
 if(joining&&L.phase!=='signingIn'&&L.phase!=='connecting'&&L.phase!=='checking'){joining=0;connect();$('cE').textContent=L.problem||'The connection was not finished. Try again.';return}
 if(!busy)refresh()}
// Redraws the bar without losing what the visitor is typing
const refresh=()=>{draw();if(view!=='trip')return;const q=$('q'),v=q?q.value:'',f=q&&document.activeElement===q;drawTrip();if($('q')){$('q').value=v;if(f)$('q').focus({preventScroll:true})}};
const ext=n=>open(head('Connect '+n)+`<p>AI Wallet is a free browser extension. It links your ${n} account to this site, and this site never sees your password.</p><ol class="steps"><li>Add AI Wallet to your browser<small>Chrome, Edge, Brave, Opera or Firefox on a computer</small></li><li>Sign in to ${n} inside AI Wallet</li><li>Come back here and allow this site</li></ol>${safari?'<p class="warn">You are using Safari. AI Wallet is not ready for Safari on Mac yet.</p>':''}<button type="button" class="btn" data-acct="${n}">I have added it, connect ${n}</button><button type="button" class="btn" data-back>See the other options</button><p class="s">Design demo. Nothing gets installed.</p>`);
function done(n,b){const box=D.open;b.disabled=true;b.textContent='Connecting';busy=1;setTimeout(()=>{busy=0;if(box&&!D.open)return;st.acct=n;st.left=n==='TensorPass'?5:0;save();const p=pending;pending=null;if(D.open)D.close();draw();
 talk=1;$('live').textContent=`You're connected with ${n}.`;show();if(p&&p.q)ask(p.q)},900)}
document.addEventListener('click',e=>{const t=e.target,q=s=>t.closest(s);let b;
 if(q('[data-close]')||t===D)D.close();
 else if(q('[data-faq]'))faq();else if(q('[data-back]'))connect();
 else if(b=q('[data-ext]'))(live.on?extLive:ext)(b.dataset.ext);else if(b=q('[data-acct]'))live.on?signIn():done(b.dataset.acct,b);
 else if(q('[data-stop]')){joining=0;live.cancel();connect()}else if(q('[data-leave]'))live.leave();
 else if(b=q('.place'))pick(P1(b.dataset.id).n);
 else if(b=q('[data-try]')){const k=b.dataset.try;demo[k][1]=demo[k][1]?0:1;b.textContent=demo[k][1]?'Back to the first plan':'Make day 2 cheaper';$('sd').innerHTML=dayList(demo)}
 else if(b=q('[data-n]')){const k=b.dataset.n;setDays(st.trip.n+ +k);const e=document.querySelector(`[data-n="${k}"]`);(e.disabled?document.querySelector(`[data-n="${-k}"]`):e).focus()}
 else if(b=q('[data-photo]'))photos(b.dataset.photo);else if(q('[data-credits]'))photos('',1);
 else if(b=q('[data-ask]')){$('q').value=b.dataset.ask;$('qE').textContent='';$('q').focus({preventScroll:true})}
 else if(q('[data-hush]'))hush();else if(q('[data-talk]')){talk=1;show()}
 else if(b=q('[data-day]')){const i=+b.dataset.day;if(innerWidth<1280)hush();seeDay(i)}
 else if(q('[data-retry]')){const m=log().pop();ask(m.q)}
 else if(b=q('[data-yes]'))decide(+b.dataset.yes,1);else if(b=q('[data-no]'))decide(+b.dataset.no,0);
 else if(q('[data-conn]')){pending=null;connect()}
 else if(q('[data-edit]')){if(innerWidth<1280)hush();document.querySelector('.adj').scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});$('tp').focus({preventScroll:true})}
 else if(b=q('[data-free]')){if(busy)return;const f=FAQ[b.dataset.free];talk=1;tell({q:f[0],a:f[1],fx:can()?'No free answer was used.':''});save();show()}});
D.addEventListener('close',()=>{if(joining&&!D.open){joining=0;live.cancel()}if(!busy&&!D.open)pending=null});
let view='';
function route(){const v=location.hash==='#trip'?'trip':'home';if(v===view)return;const first=!view;view=v;if(D.open)D.close();$('v-home').hidden=v!=='home';$('v-trip').hidden=v!=='trip';
 if(v==='trip'){drawTrip();scrollTo(0,0);if(!first)$('th').focus({preventScroll:true})}else{draw();const el=location.hash.length>1&&$(location.hash.slice(1));if(el)el.scrollIntoView();else scrollTo(0,0)}}
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&talk&&view==='trip'&&!D.open&&!busy)hush()});
// The idea cards are tall: once people scroll into the plan they fold away, and come back when the question field has focus.
// Folding waits for the end of a click, so nothing moves under the pointer.
const fold=()=>{const a=document.activeElement,c=document.body.classList;if(a.id==='q')c.remove('past');else if(!a.closest('.ask'))c.toggle('past',scrollY>240)};
addEventListener('scroll',fold,{passive:true});addEventListener('click',fold);addEventListener('keyup',fold);addEventListener('focusin',e=>{if(e.target.id==='q')fold()});
const start=()=>{let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(s&&s.days)st={...S0,...s};// Older visits saved this line in the chat; the bar below the question field already says it
 for(const k in st.chat)st.chat[k]=st.chat[k].filter(m=>!/^You're connected with/.test(m.a||''));$('to').value=st.to;$('bud').value=st.bud;draw();route()};
$('reset').onclick=()=>{talk=0;st={...S0,trips:{},chat:{}};save();$('to').value=st.to;$('bud').value=st.bud;$('picked').textContent='';clear();draw();scrollTo(0,0)};
start();
if(live.on){syncLive();live.subscribe(syncLive);live.onDraft(q=>{if(!st.trip)return;location.hash='trip';route();$('q').value=q;$('q').focus({preventScroll:true})})}
