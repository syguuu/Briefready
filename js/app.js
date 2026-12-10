//#core
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON=String.raw`jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?`;
const MONF='january|february|march|april|may|june|july|august|september|october|november|december';
const MONX='january|february|march|april|june|july|august|september|october|november|december';
const NUM='one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve';
const DAYS='monday|tuesday|wednesday|thursday|friday|saturday|sunday';
const SAMPLE="Hi, we run a small bakery and need a modern website quickly. Something like a clean, simple site with a few pages and online ordering. We don't need a blog. I'll send the logo and photos. Budget is around $800, and it should be live by Friday. We'd like it on Shopify. Our customers are mostly local families. Thanks!";
const F={deliverable:['Deliverable','What exactly should be delivered (for example a website, web app or landing page)?','High'],
features:['Features','Which features are required?','Medium'],
excluded:['Not included','',''],
platform:['Platform or technology','Do you have a preferred platform or technology?','Low'],
pages:['Pages or screens','How many pages or screens are in scope, and what should each contain?','High'],
deadline:['Deadline','What is the delivery deadline (exact date and time zone)?','High'],
budget:['Budget','What is your budget for this project (with currency)?','High'],
ownership:['Content provided by','Who will provide the content (text, images, logo), and by when?','Medium'],
audience:['Target audience','Who is the target audience?','Medium'],
done:['Definition of done','What must be true for you to accept the delivery as complete?','High'],
design:['Design references and brand assets','Do you have brand colours, fonts or example sites I should follow?','Medium'],
hosting:['Hosting and domain','Who handles hosting and the domain name?','Low'],
revisions:['Revisions','How many rounds of revisions are included?','Medium']};
const AMT=String.raw`\d(?:[\d,]*\d)?(?:\.\d+)?`;
const D=[
{c:'c',f:'budget',l:'Budget (amount stated)',n:'Confirm what this amount covers.',re:String.raw`(?:[$€£₹]\s?${AMT}(?:\s?[km]\b)?(?:\s?(?:-|–|to)\s?[$€£₹]?\s?${AMT}(?:\s?[km]\b)?)?|\b(?:usd|inr|eur|gbp|rs\.?)\s?${AMT}(?:\s?[km]\b)?|\b${AMT}\s?[km]?\s?(?:usd|inr|eur|gbp|dollars|rupees|euros|pounds|bucks|lakhs?)\b|\bbudget\s+(?:(?:is|of|around|about|roughly|approx\.?|max(?:imum)?|up to|under)\s+)*${AMT}(?:\s?[km]\b)?)`},
{c:'c',f:'pages',l:'Page count',re:String.raw`\b(?:\d{1,3}\s?(?:-|–|to)\s?)?(?:\d{1,3}|${NUM})[- ]?(?:pages?|screens?)\b|\b(?:single|one)[- ]?pag(?:e|er)\b`},
{c:'c',f:'deadline',l:'Deadline (exact date)',re:String.raw`\b(?:(?:by|before|on|until|due(?: on)?|no later than)\s+)?(?:\d{4}-\d{2}-\d{2}|\d{4}\/\d{1,2}\/\d{1,2}|\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}|\d{1,2}(?:st|nd|rd|th)?\s+(?:of\s+)?(?:${MON})\b(?:,?\s*\d{4})?|(?:${MON})\.?\s+\d{1,2}(?:st|nd|rd|th)?\b(?:,?\s*\d{4})?)`},
{c:'c',f:'ownership',l:'Content provided by',re:String.raw`\b(?:i|we)(?:['’]ll| will|['’]ve| have| can)?\s+(?:provide|send|supply|share|give|write|prepare|have)\s+(?:you\s+)?(?:the\s+|all\s+the\s+|all\s+|our\s+|my\s+)?(?:content|copy|text|images?|photos?|logo|assets?|branding|materials?)\b`},
{c:'c',f:'ownership',l:'Content provided by',re:String.raw`\b(?:content|copy|text|images?|photos?|logo|assets?|materials?)\s+(?:will be|is|are|to be)\s+(?:provided|supplied|sent|shared)(?:\s+by\s+(?:us|me|myself|the client))?\b`},
{c:'c',f:'platform',l:'Platform or technology',neg:1,re:String.raw`\b(?:wordpress|shopify|wix|webflow|squarespace|woocommerce|react native|react\.js|reactjs|next\.?js|vue(?:\.js)?|angular|flutter|laravel|django|node\.?js|figma|php|html|android|ios|firebase|swift|kotlin|typescript|tailwind|bootstrap|mongodb|mysql|postgres(?:ql)?|aws|vercel|netlify|stripe|paypal|razorpay)\b`},
{c:'c',f:'features',l:'Requested feature',neg:1,re:String.raw`\b(?:log ?in|sign[- ]?up|sign in|authentication|user accounts?|payments?|payment gateway|checkout|shopping cart|cart|wishlist|coupons?|blog|(?:contact|booking|order|signup|sign-up|registration|lead|enquiry|inquiry|feedback) forms?|online ordering|booking|appointments?|admin (?:panel|dashboard)|(?:user |analytics )?dashboards?|site search|search (?:bar|function|feature)|newsletter|chat ?bots?|live chat|whatsapp|seo|animations?|dark mode|multi-?lingual|multiple languages|responsive|mobile[- ]friendly|cms|analytics|notifications?|gallery|google maps?|api|integrations?|invoic(?:e|es|ing)|subscriptions?|reports?|social media (?:links|feeds?|integration))\b`},
{c:'c',f:'deliverable',l:'Deliverable',neg:1,re:String.raw`\b(?:landing pages?|web ?pages?|web ?sites?|sites?|web app(?:lication)?s?|mobile apps?|apps?|online (?:stores?|shops?)|e-?commerce(?: site| store| website)?|portfolio(?: site| website)?|redesign|saas)\b`},
{c:'u',f:'deadline',l:'Deadline (relative or vague)',n:'No exact date given.',re:String.raw`\b(?:(?:by|before|on|until|due|this|next)\s+)?(?:${DAYS})\b|\b(?:(?:by|before|until)\s+(?:the\s+)?\d{1,2}(?:st|nd|rd|th)|(?:by|before|in|during|until)\s+(?:the\s+)?(?:end|middle|beginning|start)\s+of\s+(?:the\s+)?(?:${MONF}|month|week|year|quarter)|(?:end|middle|beginning|start)\s+of\s+(?:the\s+)?(?:${MONF})|(?:mid[- ]|early\s+|late\s+)(?:${MONF})|(?:(?:by|before|in|during|until)\s+)?(?:${MONF})\s+\d{4}|(?:by|before|until)\s+(?:${MONX})|q[1-4](?:\s+\d{4})?|as soon as (?:possible|you can)|at the earliest|(?:this|next)\s+(?:weekend|month|quarter|year)|tomorrow|tonight|today|next week|this week|end of (?:the )?(?:day|week|month)|eod|asap|urgent(?:ly)?|immediately|right away|soon|quick(?:ly)?|rush(?:ed)?|time[- ]sensitive|(?:in|within) (?:a|an|\d+(?:\s?(?:-|–|to)\s?\d+)?|one|two|three|four|five|six|a few|a couple of|couple of|few) (?:hours?|days?|weeks?|months?))\b`},
{c:'u',f:'budget',l:'Budget (vague)',n:'No amount given.',re:String.raw`\b(?:cheap(?:ly)?|affordable|low[- ]cost|low budget|budget[- ]friendly|reasonable (?:price|cost|rate)s?|tight budget|small budget|inexpensive)\b`},
{c:'u',f:'pages',l:'Page count (vague)',n:'No exact number given.',re:String.raw`\b(?:(?:a )?few|a couple of|couple of|several|some|many|multiple)\s+(?:pages|screens)\b|\bmulti[- ]page\b`},
{c:'u',f:'ownership',l:'Content provided by (unclear)',n:'It is not clear who writes or supplies the content.',re:String.raw`\b(?:you|someone)(?:\s+(?:can|could|will|should|would))?\s+(?:write|create|source|find|prepare)\s+(?:the\s+|all\s+the\s+|all\s+)?(?:content|copy|text|images?|photos?)\b`},
{c:'u',f:'design',l:'Reference mentioned',n:'Which parts of the reference should be matched?',k:'ref',up:1,pre:/\b(?:sites?|apps?|websites?|pages?|designs?|styles?|looks?|something|ones?|stores?|platforms?|layouts?|shops?)\s+$/i,re:String.raw`\b(?:like|similar to|inspired by|modeled (?:on|after)|as good as)\s+(?:an?\s+|the\s+)?(?!(?:i|we|it|they|you|this|that|there|he|she|and|or|but|so)\b)([a-z][\w-]*(?:\.[a-z0-9][\w-]*)*)`},
{c:'u',f:'wording',l:'Vague wording',n:'Subjective term: ask for a measurable definition.',re:String.raw`\b(?:modern|simple|clean|professional|beautiful|attractive|stunning|elegant|luxur(?:y|ious)|premium|sleek|minimal(?:ist)?|polished|eye[- ]catching|engaging|creative|trendy|fancy|bold|playful|classy|user[- ]friendly|intuitive|easy|smooth|seamless|interactive|fast|lightweight|optimi[sz]ed|scalable|secure|robust|flexible|reliable|high[- ]quality|and so on|etc|(?:a few|several|some|many|lots of|a couple of|a bunch of)\s+(?:more\s+)?(?:features|sections|options|integrations|languages|products|items|things))\b`}];
D.forEach(d=>{d.r=new RegExp(d.re,'gi')});
const P={audience:String.raw`\b(?:audience|customers?|users?|visitors?|students?|patients?|readers?|shoppers?|families|parents|kids|teachers|employees|target market)\b`,
done:String.raw`\b(?:accept(?:ance)?|done when|definition of done|sign[- ]?off|approv(?:e|al|ed)|criteria)\b`,
design:String.raw`\b(?:logo|brand(?:ing)?|colou?rs?|mock-?ups?|wireframes?|references?|inspiration|style guide|fonts?)\b`,
hosting:String.raw`\b(?:hosting|domains?|deploy(?:ment|ed)?|servers?)\b`,
revisions:String.raw`\b(?:revisions?|rounds? of (?:changes|edits|feedback)|feedback rounds?)\b`};
const NEGW=/\b(?:no|not|without|never|exclude[ds]?|excluding|skip|nor|cannot|dont|doesnt|wont|cant|\w+n['’]t)\b/gi;
const STOP=/\b(?:but|however|except|though|although|while|whereas|want|wants|wanted|need|needs|include|includes|including|with|plus|also|just|only|instead|rather)\b|;/i;
const LEAD=/^\s*(?:really\s+|actually\s+|currently\s+|particularly\s+)?(?:need|want|require|have|include|use|expect|plan|like|looking for|asking for)\b/i;
const HEDGE=/\b(?:maybe|perhaps|might|not sure|unsure|if possible|possibly|optional(?:ly)?|nice to have|would be nice|depending|not certain|tbd|to be decided|if (?:the )?(?:budget|time) (?:allows|permits)|down the line|later on|phase (?:2|two)|eventually|in the future)\b/i;
const sentStart=(t,s)=>{let a=s;while(a>0&&s-a<90&&!/[.!?\n]/.test(t[a-1]))a--;return a};
function negated(t,s){const seg=t.slice(sentStart(t,s),s);let last=null,m;NEGW.lastIndex=0;
while((m=NEGW.exec(seg)))last=m;if(!last)return false;
let tail=seg.slice(last.index+last[0].length);
if(/^\s*(?:only|just|sure|certain)\b/i.test(tail))return false;
tail=tail.replace(LEAD,'');return !STOP.test(tail)&&tail.length<70}
function hedged(t,s,e){const clause=t.slice(sentStart(t,s),s).split(/[,;]|\b(?:and|but)\b/i).pop();
const post=t.slice(e,e+45).split(/[,;.!?\n]|\b(?:and|but)\b/i)[0];
return HEDGE.test(clause)||HEDGE.test(post)}
const PRI={deadline:'High',budget:'High',pages:'High',done:'High',style:'Medium',ux:'Medium',metric:'Medium',list:'Medium',audience:'Medium',design:'Medium',ref:'Medium',hedge:'Medium',ownership:'Medium',hosting:'Low',revisions:'Medium'};
const T={deadline:Q=>`You wrote ${Q}. What exact date and time zone is the deadline?`,
budget:Q=>`You wrote ${Q}. What is the maximum budget, with currency?`,
pages:Q=>`You wrote ${Q}. How many pages or screens are expected, and what should each contain?`,
style:Q=>`Can you share 2 to 3 example sites or screenshots that show what ${Q} should look like?`,
ux:Q=>`What should a visitor be able to do, in how many steps, for it to count as ${Q}?`,
metric:Q=>`What measurable target do you have in mind for ${Q} (for example load time, number of users or security requirements)?`,
list:Q=>`You wrote ${Q}. Can you spell out exactly what is meant?`,
audience:Q=>`Who exactly is this for (${Q})? Please describe the main audience.`,
done:Q=>`What must be true for you to accept the delivery (${Q})?`,
design:Q=>`Which brand assets or design references (${Q}) should be used, and can you share them?`,
ref:Q=>`You referred to ${Q}. Which specific parts (layout, features or look) should be matched?`,
hedge:Q=>`You sounded unsure about ${Q}. Is it required, optional or out of scope?`,
ownership:Q=>`You wrote ${Q}. Who will write or supply the content (text, images, logo), and by when?`,
hosting:Q=>`Who handles hosting and the domain (${Q}), and do you already have them?`,
revisions:Q=>`How many rounds of revisions are included (${Q})?`};
const J=a=>{const q=a.map(i=>'“'+i.quote+'”');return q.length>1?q.slice(0,-1).join(', ')+' and '+q[q.length-1]:q[0]};
function analyze(text){
const map=new Map(),taken=[];let n=0;
const free=(s,e)=>!taken.some(t=>s<t[1]&&e>t[0]);
const add=(c,f,l,s,e,note,k)=>{const quote=text.slice(s,e),key=c+'|'+f+'|'+(k||'')+'|'+quote.toLowerCase();taken.push([s,e]);
let it=map.get(key);if(!it){it={id:'i'+(n++),cat:c,f,label:l,quote,note:note||'',k:k||'',spans:[],q:'',pri:''};map.set(key,it)}
it.spans.push([s,e]);return it};
for(const d of D){for(const m of text.matchAll(d.r)){
const s=m.index,e=s+m[0].length;if(!m[0].trim()||!free(s,e))continue;
if(d.up&&!/^[A-Z]/.test(m[m.length-1]))continue;
if(d.pre&&/^like/i.test(m[0])&&!d.pre.test(text.slice(Math.max(0,s-14),s)))continue;
if(d.neg&&negated(text,s))add('c','excluded','Not wanted',s,e,'Client said this is not needed.');
else if(d.neg&&hedged(text,s,e))add('u',d.f,d.l,s,e,'Client sounded unsure: confirm whether it is required.','hedge');
else add(d.c,d.f,d.l,s,e,d.n,d.k)}}
for(const f of Object.keys(P)){for(const m of text.matchAll(new RegExp(P[f],'gi'))){
const s=m.index,e=s+m[0].length;if(free(s,e)){add('u',f,F[f][0],s,e,'Mentioned, but no details given.');break}}}
const items=[...map.values()].sort((a,b)=>a.spans[0][0]-b.spans[0][0]);
const have=f=>items.some(i=>i.f===f),miss=[];
for(const f of Object.keys(F)){if(f==='excluded'||have(f))continue;
if(f==='pages'){const dl=items.filter(i=>i.f==='deliverable'&&i.cat==='c');if(dl.length&&!dl.some(i=>/site|page|app|store|shop|commerce|portfolio|saas/i.test(i.quote)))continue}
miss.push({id:'m'+f,cat:'m',f,label:F[f][0],q:F[f][1],pri:F[f][2],spans:[]})}
const g={};
for(const i of items.filter(i=>i.cat==='u')){let k=i.k||i.f;
if(k==='wording')k=/^(?:modern|clean|sleek|minimal|professional|beautiful|attractive|stunning|elegant|luxur|premium|polished|eye|engaging|high|creative|trendy|fancy|bold|playful|classy)/i.test(i.quote)?'style':/simple|easy|user|intuitive|smooth|seamless|interactive/i.test(i.quote)?'ux':/fast|lightweight|optimi|scalable|secure|robust|flexible|reliable/i.test(i.quote)?'metric':'list';
(g[k]=g[k]||[]).push(i)}
for(const k of Object.keys(g)){g[k][0].q=T[k](J(g[k]));g[k][0].pri=PRI[k]}
return{items,miss}}
const qt=a=>a.map(i=>'“'+i.quote+'”').join(', ');
const LBL={deliverable:'Deliverable',features:'Feature',pages:'Page count',platform:'Platform',deadline:'Deadline',budget:'Budget',ownership:'Content from client',excluded:'Out of scope'};
const ORD=['deliverable','pages','features','platform','deadline','budget','ownership','excluded'];
function qList(res){const r={High:0,Medium:1,Low:2};return[...res.items.filter(i=>i.cat==='u'&&i.q),...res.miss].sort((a,b)=>r[a.pri]-r[b.pri])}
function mkCheck(res){const done=[],todo=[],seen=new Set();
ORD.forEach(f=>res.items.filter(i=>i.cat==='c'&&i.f===f).forEach(i=>done.push({t:LBL[f]+': “'+i.quote+'”',id:i.id})));
res.items.filter(i=>i.cat==='u'&&i.f!=='wording').forEach(i=>{if(seen.has(i.f))return;seen.add(i.f);
todo.push({t:'Confirm '+F[i.f][0].toLowerCase()+' (client wrote '+qt(res.items.filter(x=>x.cat==='u'&&x.f===i.f))+')',id:i.id})});
const w=res.items.filter(i=>i.f==='wording');if(w.length)todo.push({t:'Define vague wording: '+qt(w),id:w[0].id});
res.miss.forEach(m=>todo.push({t:'Decide '+F[m.f][0].toLowerCase()}));
return{done,todo}}
function mkBrief(res,text){const c=res.items.filter(i=>i.cat==='c'),u=res.items.filter(i=>i.cat==='u'),k=mkCheck(res),qs=qList(res);
const conf=ORD.map(f=>{const a=c.filter(i=>i.f===f);return a.length?'- **'+LBL[f]+':** '+qt(a):''}).filter(Boolean);
const unc=u.map(i=>'- “'+i.quote+'” ('+(F[i.f]?F[i.f][0]:'Wording')+'): '+(i.note||'Needs detail.'));
const mis=res.miss.map(m=>'- **'+m.label+':** To be confirmed');
const box=a=>a.map(x=>'- [ ] '+x.t).join('\n');
return['# Project brief','','## Original request',text.trim().split('\n').map(l=>'> '+l).join('\n'),'','## Confirmed requirements',conf.length?conf.join('\n'):'- Nothing confirmed yet','','## Unclear wording',unc.length?unc.join('\n'):'- None flagged','','## Decisions still missing',mis.length?mis.join('\n'):'- None','','## Deliverables checklist','### From the request',k.done.length?box(k.done):'- None stated','','### To confirm before starting',k.todo.length?box(k.todo):'- Nothing outstanding','','## Questions for the client',qs.length?qs.map((x,i)=>(i+1)+'. '+x.q).join('\n'):'No open questions.',''].join('\n')}
function mkPlain(md){return md.replace(/\*\*/g,'').replace(/^#{1,6}\s+/gm,'').replace(/^> ?/gm,'  ')}
function srcHtml(text,items){const sp=[];items.forEach(i=>i.spans.forEach(s=>sp.push([s[0],s[1],i])));sp.sort((a,b)=>a[0]-b[0]);
let h='',p=0;for(const [s,e,i] of sp){h+=esc(text.slice(p,s))+'<mark class="mk '+i.cat+'" data-id="'+i.id+'" tabindex="0" role="button" aria-label="'+esc(i.label)+'">'+esc(text.slice(s,e))+'</mark>';p=e}
return h+esc(text.slice(p))}
//#endcore
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY='briefready.draft',TK='briefready.theme';
const EX=[{t:'Local bakery',s:SAMPLE},
{t:'Dental clinic',s:"Need a 5-page site for my dental clinic by 15 June 2026. Budget ₹50,000. No e-commerce. We will provide content. Must be responsive with a contact form. Open to WordPress."},
{t:'Startup app',s:"Hey! We're a startup building an app, ASAP. It needs to be fast, secure and easy to use, with login and payments. Budget is flexible but we want it cheap. Think Uber, etc."}];
let text='',res=null,qs=[],ck=null,tt=0,lt=0;
try{const v=localStorage.getItem(KEY);if(v)$('#txt').value=v;const th=localStorage.getItem(TK);if(th)root.dataset.theme=th}catch(e){}
function sky(){let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
const rc=(c,x,y,w,h)=>'<rect class="'+c+'" x="'+(x|0)+'" y="'+(y|0)+'" width="'+(w|0)+'" height="'+(h|0)+'"/>';
const row=(c,lo,hi,win)=>{let h='',x=-10;while(x<1210){const w=22+r()*44,ht=lo+r()*(hi-lo);h+=rc(c,x,300-ht,w,ht)+(win?rc('wn',x,300-ht,w,ht):'');x+=w+2}return h};
const es=[[690,140,110],[712,96,160],[730,60,205],[744,32,240]].map(a=>rc('b',a[0],300-a[2],a[1],a[2])+rc('wn',a[0],300-a[2],a[1],a[2])).join('')+rc('b',758,24,4,50);
$('#sky').innerHTML='<svg viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice"><defs><pattern id="win" width="8" height="10" patternUnits="userSpaceOnUse"><rect class="pw" x="2" y="3" width="3" height="4"/></pattern></defs>'+row('a',50,150)+row('b',34,104,1)+es+'</svg>'}
sky();
const words=()=>{const t=$('#txt').value.trim(),n=t?t.split(/\s+/).length:0;$('#cnt').textContent=n+(n===1?' word':' words')};
const save=()=>{if(!pref.draft)return;try{localStorage.setItem(KEY,$('#txt').value)}catch(e){}};
function live(){clearTimeout(lt);lt=setTimeout(()=>{const t=$('#txt').value,L=$('#live');if(!t.trim()||t.length>20000){L.innerHTML='';return}
const r=analyze(t),n=k=>r.items.filter(i=>i.cat===k).length;
L.innerHTML='<span class="chip c">'+n('c')+' confirmed</span><span class="chip u">'+n('u')+' unclear</span><span class="chip m">'+r.miss.length+' missing</span>'},240)}
words();live();
$('#exs').innerHTML=EX.map((x,i)=>'<button class="pill" style="--i:'+i+'" data-ex="'+i+'">'+x.t+'</button>').join('');
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2200)}
function cu(el,to,sx){sx=sx||'';if(rm){el.textContent=to+sx;return}const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/700);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+sx;if(p<1)requestAnimationFrame(f)})(t0)}
function thumb(s){const b=s.querySelector('[aria-selected="true"],[aria-checked="true"]'),i=s.querySelector('i');
if(!b||!i||!b.offsetWidth)return;i.style.cssText='left:'+b.offsetLeft+'px;top:'+b.offsetTop+'px;width:'+b.offsetWidth+'px;height:'+b.offsetHeight+'px';
if(s.scrollWidth>s.clientWidth)s.scrollTo({left:b.offsetLeft-(s.clientWidth-b.offsetWidth)/2,behavior:rm?'auto':'smooth'});
requestAnimationFrame(()=>s.classList.add('rdy'))}
const thumbs=()=>$$('.seg').forEach(thumb);
function pick(seg,btn){const at=seg.getAttribute('role')==='radiogroup'?'aria-checked':'aria-selected';seg.querySelectorAll('button').forEach(b=>b.setAttribute(at,String(b===btn)));thumb(seg)}
const TT={rv:['Review','Every finding links to the words it came from.'],br:['Draft brief','Edit the text, then copy it.'],ck:['Checklist','Tick items off as you work through them.'],q:['Questions','Choose what to send to the client.']};
function toggleAcc(b){const ab=b.nextElementSibling,o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));b.parentElement.classList.toggle('open',!o);ab.style.height=(o?0:ab.firstElementChild.offsetHeight)+'px'}
function fit(t){t.style.height='auto';t.style.height=(t.scrollHeight+2)+'px'}
const ORD2=['rv','br','ck','q'];let cur='rv';
function show(t){const dx=(ORD2.indexOf(t)-ORD2.indexOf(cur))*16;cur=t;pick($('#tabs'),$('#tabs [data-tab="'+t+'"]'));ORD2.forEach(k=>{const e=$('#p-'+k);if(k===t)e.style.setProperty('--dx',dx+'px');e.hidden=k!==t});$('#ct').textContent=TT[t][0];$('#cs').textContent=TT[t][1];if(t==='br')fit($('#brt'));if(t==='q')fit($('#emt'))}
function setFilter(f){$$('#stats [data-f]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.f===f)));const p=$('#p-rv'),s=$('#src');[p,s].forEach(e=>f?e.dataset.f=f:e.removeAttribute('data-f'));if(f)show('rv')}
function row(i,x){const st=' style="--i:'+Math.min(x,12)+'"';
if(i.cat==='m')return '<div class="r m"><i class="d"></i><span><span class="qv">'+esc(i.label)+'</span><span class="nt">Not found in the message. Ask: '+esc(i.q)+'</span></span></div>';
return '<button class="r '+i.cat+'" data-id="'+i.id+'"'+st+'><i class="d"></i><span><span class="l">'+esc(i.label)+'</span><span class="qv">“'+esc(i.quote)+'”</span>'+(i.note?'<span class="nt">'+esc(i.note)+'</span>':'')+'</span></button>'}
const grp=(t,k,a)=>'<div class="g g'+k+'"><div class="gh">'+t+'<span class="n">'+a.length+'</span></div><div class="rows">'+(a.length?a.map(row).join(''):'<p class="empty">Nothing here.</p>')+'</div></div>';
function drawCk(){let n=0;const cr=x=>'<label class="cr"'+(x.id?' data-id="'+x.id+'"':'')+'><input class="ck" type="checkbox" data-ck="'+(n++)+'"><span>'+esc(x.t)+'</span></label>';
const g=(t,a)=>a.length?'<div class="g"><div class="gh">'+t+'<span class="n">'+a.length+'</span></div><div class="rows">'+a.map(cr).join('')+'</div></div>':'';
$('#ckl').innerHTML=g('From the request',ck.done)+g('To confirm before starting',ck.todo)||'<p class="empty">Nothing to list.</p>';prog()}
function prog(){const a=$$('#ckl .ck'),d=a.filter(x=>x.checked).length;$('#pt').textContent=d+' of '+a.length+' complete';$('#pbi').style.width=(a.length?100*d/a.length:0)+'%'}
function mkEm(){const a=$$('#ql .ck:checked').map(b=>qs[+b.dataset.qi].q);$('#emt').value=a.length?'Hi,\n\nThanks for your message. Before I start, could you confirm a few points?\n\n'+a.map((q,i)=>(i+1)+'. '+q).join('\n')+'\n\nThanks!':'';if(!$('#p-q').hidden)fit($('#emt'))}
function draw(){const c=res.items.filter(i=>i.cat==='c'),u=res.items.filter(i=>i.cat==='u');
const fs=['deliverable','features','platform','pages','deadline','budget','ownership'],ok=fs.filter(f=>c.some(i=>i.f===f)).length,pct=Math.round(100*ok/fs.length);
$('#n-c').textContent=c.length;$('#n-u').textContent=u.length;$('#n-m').textContent=res.miss.length;
const rg=$('#rg');rg.style.strokeDashoffset=213.6;requestAnimationFrame(()=>requestAnimationFrame(()=>{rg.style.strokeDashoffset=213.6*(1-pct/100)}));
cu($('#rp'),pct,'%');$('#rs').textContent=ok+' of '+fs.length+' core fields confirmed';
$('#src').innerHTML=srcHtml(text,res.items);
$('#p-rv').innerHTML=grp('Confirmed','c',c)+grp('Unclear','u',u)+grp('Missing','m',res.miss);
setFilter('');$('#brt').value=mkBrief(res,text);$('#ed').classList.remove('show');
ck=mkCheck(res);drawCk();
qs=qList(res);$('#ql').innerHTML=qs.length?'<div class="rows">'+qs.map((x,i)=>'<label class="cr"><input class="ck" type="checkbox" checked data-qi="'+i+'"><span><b class="pl">'+x.pri+'</b>'+esc(x.q)+'</span></label>').join('')+'</div>':'<p class="empty">No open questions.</p>';
mkEm();$('#t-rv').textContent=res.items.length+res.miss.length;$('#t-ck').textContent=ck.done.length+ck.todo.length;$('#t-q').textContent=qs.length}
function setActive(id,sc){$$('.on').forEach(e=>e.classList.remove('on'));if(!id)return;
$$('[data-id="'+id+'"]').forEach(e=>e.classList.add('on'));
if(sc==='src'){const m=$('.mk.on');if(m)m.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'})}
if(sc==='card'){show('rv');const k=$('#p-rv .on');if(k)k.scrollIntoView({block:'nearest',behavior:rm?'auto':'smooth'})}}
function route0(){const w=location.hash==='#analysis';$('#home').classList.remove('leave');$('#work').classList.remove('leave');
if(w&&!res){const t=$('#txt').value;if(!t.trim()){location.hash='';return}text=t;res=analyze(t)}
$('#work').hidden=!w;$('#home').hidden=w;document.body.classList.toggle('res',w);
document.title=w?'Brief workspace – BriefReady':'BriefReady';
if(w){draw();show('rv');scrollTo(0,0);requestAnimationFrame(()=>{thumbs();$('#wt').focus({preventScroll:true})})}
else{if(!location.hash)scrollTo(0,0);requestAnimationFrame(thumbs)}}
addEventListener('hashchange',route);
function go(){const c=$('#card');if(!$('#txt').value.trim()){$('#err').textContent='Paste a client message, or choose an example below.';c.classList.remove('no');void c.offsetWidth;c.classList.add('no');$('#txt').focus();return}
$('#err').textContent='';text=$('#txt').value;res=analyze(text);rec(text);
if(rm){location.hash='analysis';return}
const b=$('#go');if(b.disabled)return;b.disabled=true;b.classList.add('busy');b.dataset.o=b.textContent;b.textContent='Analyzing';
setTimeout(()=>{$('#home').classList.add('leave');setTimeout(()=>{b.disabled=false;b.classList.remove('busy');b.textContent=b.dataset.o;location.hash='analysis'},200)},320)}
function legacy(v){const t=document.createElement('textarea');t.value=v;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
async function copy(v,btn){let ok=true;try{await navigator.clipboard.writeText(v)}catch(e){ok=legacy(v)}
toast(ok?'Copied to clipboard':'Copy failed. Select the text and copy it manually.');
if(btn&&ok){btn.dataset.o=btn.dataset.o||btn.textContent;btn.textContent='Copied';setTimeout(()=>{btn.textContent=btn.dataset.o},1600)}}
const ckText=()=>$$('#ckl .cr').map(l=>(l.querySelector('input').checked?'[x] ':'[ ] ')+l.textContent.trim()).join('\n');
const src=k=>k==='brt'?$('#brt').value:k==='plain'?mkPlain($('#brt').value):k==='emt'?$('#emt').value:ckText();
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const sync=()=>$$('.sw').forEach(b=>b.setAttribute('aria-checked',String(dark())));sync();
$$('.sw').forEach(b=>{b.onclick=()=>{const n=dark()?'light':'dark';root.dataset.theme=n;sync();try{localStorage.setItem(TK,n)}catch(e){}}});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',sync);
$('#go').onclick=go;
$('#clr').onclick=()=>{$('#txt').value='';save();words();live();$('#err').textContent='';$('#txt').focus()};
$('#txt').oninput=()=>{save();words();live();$('#err').textContent=''};
$('#txt').onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();go()}};
$('#back').onclick=()=>{if(rm){location.hash=ret;return}$('#work').classList.add('leave');setTimeout(()=>{location.hash=ret},200)};
$('#cpb').onclick=e=>copy($('#brt').value,e.currentTarget);
$('#brt').oninput=()=>{$('#ed').classList.add('show');fit($('#brt'))};
$('#emt').oninput=()=>fit($('#emt'));
$('#rst').onclick=()=>{$('#brt').value=mkBrief(res,text);$('#ed').classList.remove('show');fit($('#brt'));toast('Draft brief reset')};
let rz=0;addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{thumbs();if(!$('#p-br').hidden)fit($('#brt'));if(!$('#p-q').hidden)fit($('#emt'));$$('.ai.open .ab').forEach(a=>{a.style.height=a.firstElementChild.offsetHeight+'px'})})});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(thumbs);
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let t;
if(t=q('.aq')){toggleAcc(t);return}
if(t=q('#tabs [data-tab]'))return show(t.dataset.tab);
if(t=q('#stats [data-f]'))return setFilter(t.getAttribute('aria-pressed')==='true'?'':t.dataset.f);
if(t=q('[data-copy]'))return copy(src(t.dataset.copy),t);
if(t=q('[data-ex]')){$('#txt').value=EX[+t.dataset.ex].s;save();words();live();$('#err').textContent='';$('#txt').focus({preventScroll:true});return}
if(t=q('[data-id]'))setActive(t.dataset.id,t.classList.contains('mk')?'card':'src')});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('#ql .ck'))mkEm();if(t.matches('#ckl .ck'))prog()});
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-id]');if(t&&!t.classList.contains('on'))setActive(t.dataset.id)});
document.addEventListener('keydown',e=>{const t=e.target;
if((e.key==='Enter'||e.key===' ')&&t.classList&&t.classList.contains('mk')){e.preventDefault();setActive(t.dataset.id,'card');return}
const sg=t.closest&&t.closest('.seg');if(sg&&['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)){const b=[...sg.querySelectorAll('button')],i=b.indexOf(t);if(i<0)return;e.preventDefault();const n=b[(i+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:b.length-1))%b.length];n.focus();n.click()}});
let pe=null,praf=0,mag=null,sy=0;
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;pe=e;if(praf)return;praf=requestAnimationFrame(()=>{praf=0;const v=pe,tg=v.target,s=tg.closest&&tg.closest('.glass,.lite,.ai');
if(s){const r=s.getBoundingClientRect();s.style.setProperty('--mx',(v.clientX-r.left)+'px');s.style.setProperty('--my',(v.clientY-r.top)+'px')}
const m=tg.closest&&tg.closest('.pill.pri');
if(mag&&mag!==m){mag.style.removeProperty('--tx');mag.style.removeProperty('--ty');mag=null}
if(m){const r=m.getBoundingClientRect();m.style.setProperty('--tx',Math.max(-5,Math.min(5,(v.clientX-r.left-r.width/2)*.08))+'px');m.style.setProperty('--ty',Math.max(-4,Math.min(4,(v.clientY-r.top-r.height/2)*.15))+'px');mag=m}})},{passive:true});
addEventListener('scroll',()=>{if(sy)return;sy=requestAnimationFrame(()=>{sy=0;const f=scrollY>6;$$('.navw').forEach(n=>n.classList.toggle('scrolled',f))})},{passive:true});
const rv=$$('.rev');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}}),{threshold:.12});rv.forEach((x,i)=>{x.style.setProperty('--i',i%3);io.observe(x)})}else rv.forEach(x=>x.classList.add('vis'));

//#ux
const AK='briefready.user',PK='briefready.prefs',HK=e=>'briefready.hist.'+e,FS=['deliverable','features','platform','pages','deadline','budget','ownership'];
const ACC=[{n:'Maya Rao',e:'demo@briefready.app',p:'Demo@1234',r:'Freelance web designer'},{n:'Alex Chen',e:'tester@briefready.app',p:'Test@1234',r:'Product tester'}];
const DS=[[SAMPLE,.2],[EX[1].s,1.5],[EX[2].s,3],
["Hello! I'd like a portfolio site for my photography. Around 6 pages, minimal and elegant. I can write the text myself. Budget is $1,200 and I need it by 2 March 2027.",5],
["We are a gym and want a mobile app with booking and payments. Not sure about a blog. It should look premium and be fast. Deadline is the end of next month.",8],
["Can you build a landing page for our newsletter? One page, Webflow, I will send the logo and copy. Budget up to ₹25,000, please deliver by 20 April 2027.",12]];
let user=null,pref={bg:!rm,fx:1,draft:1,hist:1,blur:26},ret='',li=0,lt2=0,st=0,op=null,tl=null;
try{const u=localStorage.getItem(AK);user=ACC.find(a=>a.e===u)||null;const o=JSON.parse(localStorage.getItem(PK)||'null');if(o&&typeof o==='object')Object.assign(pref,o)}catch(e){}
pref.blur=Math.min(44,Math.max(8,+pref.blur||26));
const sp=()=>{try{localStorage.setItem(PK,JSON.stringify(pref))}catch(e){}};
const H=()=>{try{const a=JSON.parse(localStorage.getItem(HK(user.e))||'null');return Array.isArray(a)?a:null}catch(e){return null}};
const putH=a=>{try{localStorage.setItem(HK(user.e),JSON.stringify(a))}catch(e){}};
function stat(t){const r=analyze(t),c=r.items.filter(i=>i.cat==='c'),u=r.items.filter(i=>i.cat==='u');return{pct:Math.round(100*FS.filter(f=>c.some(i=>i.f===f)).length/FS.length),c:c.length,u:u.length,m:r.miss.length,q:qList(r).length,ms:r.miss.map(m=>m.label)}}
function rec(t){ret='';if(!user||!pref.hist||!t.trim())return;const a=H()||[],s=stat(t),x=a[0];
if(x&&x.t===t)Object.assign(x,s,{d:Date.now()});else a.unshift(Object.assign({id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),t,d:Date.now()},s));putH(a.slice(0,30))}
const ago=d=>{const m=Math.max(0,Math.round((Date.now()-d)/6e4));if(m<1)return'Just now';if(m<60)return m+' min ago';const h=Math.round(m/60);if(h<24)return h+(h===1?' hour ago':' hours ago');const k=Math.round(h/24);return k<7?k+(k===1?' day ago':' days ago'):new Date(d).toLocaleDateString(undefined,{day:'numeric',month:'short'})};
const ttl=t=>{const s=t.replace(/\s+/g,' ').trim();return s.length>56?s.slice(0,56).trim()+'…':s};
const greet=()=>{const h=new Date().getHours();return h<5?'Working late':h<12?'Good morning':h<18?'Good afternoon':'Good evening'};
const to=h=>{let ok=false;try{history.replaceState(null,'','#'+h);ok=true}catch(e){}if(ok)route();else location.hash=h};
const lv=h=>{if(rm){location.hash=h;return}$('#dash').classList.add('leave');setTimeout(()=>{location.hash=h},200)};
function syncAcct(){const a=$('#acct');a.textContent=user?'Dashboard':'Sign in';a.setAttribute('href',user?'#dashboard':'#login')}
function applyPrefs(){root.dataset.bg=pref.bg?'on':'off';root.dataset.fx=pref.fx?'on':'off';root.style.setProperty('--bl',pref.blur+'px');if(typeof fxToggle==='function')fxToggle()}
/* login */
const CAP=['Paste what the client sent','See what is confirmed, unclear or missing','Get a brief and questions ready to send'];
function slide(i){li=i;$$('#fs .sl').forEach((x,k)=>{if(k===i)x.classList.add('on','run');else if(x.classList.contains('on')){x.classList.remove('on');setTimeout(()=>{if(!x.classList.contains('on'))x.classList.remove('run')},700)}});
$$('.dts button').forEach((b,k)=>b.setAttribute('aria-current',String(k===i)));$('#cap').textContent=CAP[i]}
function play(){clearInterval(lt2);if(!rm)lt2=setInterval(()=>slide((li+1)%3),5200)}
function initLogin(){$('#lerr').textContent='';$$('#fs .sl').forEach(x=>x.classList.remove('on','run'));requestAnimationFrame(()=>{slide(0);play();$('#lh').focus({preventScroll:true})})}
let signing=false;
function finishSignIn(a){user=a;try{localStorage.setItem(AK,a.e)}catch(x){}signing=false;$('#lp').value='';syncAcct();toast('Signed in as '+a.n);to('dashboard')}
function trySignIn(em,pw){if(signing)return;const er=$('#lerr'),c=$('.lc'),b=$('#ls');
const bad=m=>{er.textContent=m;c.classList.remove('no');void c.offsetWidth;c.classList.add('no')};
if(!em||!pw)return bad('Enter your email and password, or choose a demo account below.');
const a=ACC.find(x=>x.e===em&&x.p===pw);if(!a)return bad('That email and password do not match. Use one of the demo accounts below.');
er.textContent='';signing=true;b.disabled=true;b.classList.add('busy');
setTimeout(()=>{b.disabled=false;b.classList.remove('busy');try{finishSignIn(a)}catch(x){signing=false;bad('Sign-in failed. Please try again.')}},rm?0:500)}
$('#lf').onsubmit=ev=>{ev.preventDefault();trySignIn($('#le').value.trim().toLowerCase(),$('#lp').value)};
/* dashboard */
function trend(a){const p=a.slice(0,8).reverse();if(p.length<2)return'<p class="empty">Analyze at least two briefs to see how clear your requests are becoming.</p>';
const W=560,Hh=170,l=34,r=10,t=12,b=22,X=i=>l+(W-l-r)*i/(p.length-1),Y=v=>t+(Hh-t-b)*(1-v/100),pts=p.map((x,i)=>[X(i),Y(x.pct)]),ln=pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
return '<svg class="tr" viewBox="0 0 '+W+' '+Hh+'" role="img" aria-label="Readiness of your last '+p.length+' briefs"><defs><linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--acc);stop-opacity:.32"/><stop offset="1" style="stop-color:var(--acc);stop-opacity:0"/></linearGradient></defs>'
+[0,50,100].map(v=>'<line class="gl2" x1="'+l+'" x2="'+(W-r)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="0" y="'+(Y(v)+4)+'">'+v+'%</text>').join('')
+'<path class="ar" d="'+ln+'L'+X(p.length-1)+' '+Y(0)+'L'+X(0)+' '+Y(0)+'Z" fill="url(#tg1)"/><path class="ln" pathLength="1" d="'+ln+'"/>'
+pts.map((q,i)=>'<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="4.5" style="--i:'+i+'"><title>'+esc(ttl(p[i].t))+': '+p[i].pct+'%</title></circle>').join('')+'</svg>'}
function gaps(a){const m={};a.forEach(x=>(x.ms||[]).forEach(l=>m[l]=(m[l]||0)+1));const e=Object.entries(m).sort((x,y)=>y[1]-x[1]).slice(0,5);
if(!a.length)return'<p class="empty">Missing details are counted here once you analyze a brief.</p>';if(!e.length)return'<p class="empty">Nothing missing so far. Your briefs cover the essentials.</p>';
return e.map((x,i)=>'<div class="gb"><div><span>'+esc(x[0])+'</span><span class="tag">'+x[1]+(x[1]===1?' brief':' briefs')+'</span></div><div class="bt"><i style="--w:'+Math.round(100*x[1]/e[0][1])+'%;--i:'+i+'"></i></div></div>').join('')}
function rcList(a){if(!a.length)return'<p class="empty">No briefs yet. Choose an example above, or paste a client message, and the result will appear here.</p>';
return a.slice(0,8).map((x,i)=>'<div class="rb" style="--i:'+i+'"><span class="dn" style="--p:'+x.pct+'"><b>'+x.pct+'</b></span><div class="rbt"><b>'+esc(ttl(x.t))+'</b><span class="tag">'+ago(x.d)+', '+x.c+' confirmed, '+x.u+' unclear, '+x.m+' missing</span></div><div class="rba"><button class="pill" data-open="'+x.id+'">Open</button><button class="ib sm" data-del="'+x.id+'" aria-label="Remove brief">'+'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>').join('')}
function drawDash(){let a=H();if(!a){a=user.e===ACC[0].e?DS.map((x,i)=>Object.assign({id:'s'+i,t:x[0],d:Date.now()-x[1]*864e5},stat(x[0]))):[];putH(a)}
const n=a.length,avg=n?Math.round(a.reduce((s,x)=>s+x.pct,0)/n):0,sum=k=>a.reduce((s,x)=>s+x[k],0);
$('#dg').textContent=greet()+', '+user.n.split(' ')[0];$('#dsub').textContent=user.r;
$('#dl').textContent=n?'You have analyzed '+n+(n===1?' brief':' briefs')+'. Open one to pick up where you left off, or start a new one.':'Your analyzed briefs will appear here. Paste a client message to analyze your first one.';
$('#dx').innerHTML=EX.map((x,i)=>'<button class="pill" data-dx="'+i+'">'+esc(x.t)+'</button>').join('');
cu($('#s0'),n);cu($('#s1'),avg,'%');cu($('#s2'),sum('c'));cu($('#s3'),sum('q'));cu($('#dp'),avg,'%');
const rg=$('#dr');rg.style.strokeDashoffset=213.6;requestAnimationFrame(()=>requestAnimationFrame(()=>{rg.style.strokeDashoffset=213.6*(1-avg/100)}));
$('#dtr').innerHTML=trend(a);$('#dgp').innerHTML=gaps(a);$('#drc').innerHTML=rcList(a)}
/* settings */
function syncSet(){pick($('#sth'),$('#sth [data-th="'+(root.dataset.theme||'system')+'"]'));$$('[data-pf]').forEach(c=>c.checked=!!pref[c.dataset.pf]);
$('#pb').value=pref.blur;$('#pbv').textContent=pref.blur+' px';$('#sch').hidden=!user;$('#sac').textContent=user?'Sign out':'Sign in'}
function openSet(b){clearTimeout(st);op=b||document.activeElement;const s=$('#set');syncSet();s.hidden=false;void s.offsetWidth;s.classList.add('open');requestAnimationFrame(()=>{thumbs();$('.sp').focus({preventScroll:true})})}
function closeSet(){const s=$('#set');if(s.hidden)return;s.classList.remove('open');clearTimeout(st);st=setTimeout(()=>{if(!s.classList.contains('open'))s.hidden=true},rm?30:450);if(op&&op.focus)op.focus({preventScroll:true})}
function arm(b,ms){b.dataset.arm=1;b.classList.add('arm');setTimeout(()=>{delete b.dataset.arm;b.classList.remove('arm')},ms)}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let t;
if(t=q('[data-set]'))return openSet(t);
if(q('[data-close]'))return closeSet();
if(t=q('[data-th]')){const v=t.dataset.th;if(v==='system'){delete root.dataset.theme;try{localStorage.removeItem(TK)}catch(x){}}else{root.dataset.theme=v;try{localStorage.setItem(TK,v)}catch(x){}}sync();return syncSet()}
if(t=q('[data-act]')){const k=t.dataset.act;
if(k==='draft'){try{localStorage.removeItem(KEY)}catch(x){}$('#txt').value='';words();live();return toast('Saved draft cleared')}
if(k==='hist'){if(!user)return;if(!t.dataset.arm){t.dataset.o=t.textContent;t.textContent='Tap again to clear history';arm(t,3000);setTimeout(()=>{t.textContent=t.dataset.o},3000);return}putH([]);t.textContent=t.dataset.o;delete t.dataset.arm;t.classList.remove('arm');toast('Dashboard history cleared');if(location.hash==='#dashboard')drawDash();return}
if(k==='acct'){closeSet();if(user){user=null;try{localStorage.removeItem(AK)}catch(x){}syncAcct();toast('Signed out');if(location.hash==='#dashboard')location.hash='';return}location.hash='login'}return}
if(t=q('[data-demo]')){const a=ACC[+t.dataset.demo];[['#le',a.e],['#lp',a.p]].forEach(([s,v])=>{const i=$(s);i.value=v;i.classList.remove('fill');void i.offsetWidth;i.classList.add('fill')});$('#lerr').textContent='';trySignIn(a.e,a.p);return}
if(t=q('#eye')){const i=$('#lp'),on=i.type==='password';i.type=on?'text':'password';t.setAttribute('aria-pressed',String(on));t.setAttribute('aria-label',on?'Hide password':'Show password');return}
if(t=q('[data-sl]')){slide(+t.dataset.sl);play();return}
if(t=q('#nb')){location.hash='';setTimeout(()=>$('#txt').focus({preventScroll:true}),80);return}
if(t=q('[data-dx]')){$('#txt').value=EX[+t.dataset.dx].s;save();words();live();$('#dash').classList.add('leave');go();return}
if(t=q('[data-open]')){const x=(H()||[]).find(b=>b.id===t.dataset.open);if(!x)return;text=x.t;res=analyze(x.t);ret='dashboard';lv('analysis');return}
if(t=q('[data-del]')){if(!t.dataset.arm){t.setAttribute('aria-label','Confirm remove');arm(t,2800);return}putH((H()||[]).filter(b=>b.id!==t.dataset.del));toast('Brief removed');drawDash()}
const p=q('.pill');if(p&&pref.fx&&!rm&&e.detail){const r=p.getBoundingClientRect(),d=Math.max(r.width,r.height)*2,s=document.createElement('span');s.className='rp';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';p.appendChild(s);setTimeout(()=>s.remove(),650)}});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-pf]')){pref[t.dataset.pf]=t.checked?1:0;applyPrefs();sp()}});
document.addEventListener('input',e=>{if(e.target.id==='pb'){pref.blur=+e.target.value;$('#pbv').textContent=pref.blur+' px';applyPrefs();sp()}});
document.addEventListener('keydown',e=>{const s=$('#set');if(s.hidden)return;if(e.key==='Escape')return closeSet();
if(e.key==='Tab'){const f=$$('.sp button,.sp input').filter(x=>!x.hidden&&!x.disabled&&x.offsetWidth),i=f.indexOf(document.activeElement);
if(i<0){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}else if(e.shiftKey&&i===0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
/* particles: a small canvas of drifting motes, paused when hidden or when background motion is off */
const fxc=$('#fx'),fx=fxc.getContext('2d');let FP=[],fw=0,fh=0,fraf=0;
function fxSize(){const d=Math.min(2,devicePixelRatio||1);fw=innerWidth;fh=innerHeight;fxc.width=fw*d;fxc.height=fh*d;fx.setTransform(d,0,0,d,0,0);
const n=Math.round(Math.min(46,fw*fh/28000));FP=Array.from({length:n},()=>({x:Math.random()*fw,y:Math.random()*fh,r:.8+Math.random()*2,vx:(Math.random()-.5)*.14,vy:-.05-Math.random()*.14,a:.25+Math.random()*.4,ph:Math.random()*6.28}))}
function fxFrame(t){fx.clearRect(0,0,fw,fh);const dk=dark();
for(const p of FP){p.x+=p.vx+Math.sin(t/2600+p.ph)*.09;p.y+=p.vy;if(p.y<-8){p.y=fh+8;p.x=Math.random()*fw}if(p.x<-8)p.x=fw+8;if(p.x>fw+8)p.x=-8;
const al=p.a*(.65+.35*Math.sin(t/1500+p.ph));fx.beginPath();fx.arc(p.x,p.y,p.r,0,6.2832);fx.fillStyle=dk?'rgba(200,220,255,'+al.toFixed(3)+')':'rgba(50,90,160,'+(al*.5).toFixed(3)+')';fx.fill()}
fraf=requestAnimationFrame(fxFrame)}
function fxToggle(){const want=pref.bg&&!rm&&!document.hidden;
if(want&&!fraf){fxSize();fraf=requestAnimationFrame(fxFrame)}else if(!want&&fraf){cancelAnimationFrame(fraf);fraf=0;fx.clearRect(0,0,fw,fh)}}
let fxr=0;addEventListener('resize',()=>{clearTimeout(fxr);fxr=setTimeout(()=>{if(fraf)fxSize()},180)});
document.addEventListener('visibilitychange',fxToggle);
/* motion */
const aur=$('.aur');let mp=null,mr=0;
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!pref.fx||rm)return;mp=e;if(mr)return;mr=requestAnimationFrame(()=>{mr=0;const v=mp,t=v.target.closest&&v.target.closest('.tilt');
if(tl&&tl!==t){tl.style.removeProperty('--rx');tl.style.removeProperty('--ry');tl=null}
if(t){const r=t.getBoundingClientRect();t.style.setProperty('--ry',(((v.clientX-r.left)/r.width-.5)*7).toFixed(2)+'deg');t.style.setProperty('--rx',(-((v.clientY-r.top)/r.height-.5)*7).toFixed(2)+'deg');tl=t}
if(pref.bg){aur.style.setProperty('--px',(v.clientX/innerWidth*2-1).toFixed(3));aur.style.setProperty('--py',(v.clientY/innerHeight*2-1).toFixed(3))}})},{passive:true});
$$('.sw').forEach(b=>b.addEventListener('click',syncSet));
/* routing */
function route(){const h=location.hash.slice(1),v=h==='login'?'login':h==='dashboard'?'dash':'';
$('#dash').classList.remove('leave');
if(v==='dash'&&!user)return to('login');if(v==='login'&&user)return to('dashboard');
clearInterval(lt2);$('#login').hidden=v!=='login';$('#dash').hidden=v!=='dash';document.body.classList.toggle('dsh',v==='dash');
if(v){$('#home').hidden=true;$('#work').hidden=true;document.body.classList.remove('res');document.title=(v==='dash'?'Dashboard':'Sign in')+' – BriefReady';scrollTo(0,0);
if(v==='dash'){drawDash();requestAnimationFrame(()=>{thumbs();$('#dt').focus({preventScroll:true})})}else initLogin();return}
route0()}
applyPrefs();syncAcct();sync();fxToggle();
route();