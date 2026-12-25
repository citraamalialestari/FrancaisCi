'use strict';
const VER='fcf-v1.3';window.D=window.D||{};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ---------- penyimpanan: semua nama berawalan fcf_ ---------- */
const PRE='fcf_';
const LS={raw(k){try{return localStorage.getItem(k)}catch(e){return null}},get(k,d){try{const v=localStorage.getItem(PRE+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(PRE+k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem(PRE+k)}catch(e){}},keys(p=PRE){const r=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(p))r.push(k)}}catch(e){}return r}};
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
/* ---------- pindahkan progres dari aplikasi lama (fr_) : dibaca saja, tidak dihapus ---------- */
const PLANMAP={A10:'p-alpha',A11:'p-nasal',A15:'base',A16:'er',A18:'neg',A112:'proche',A20:'irre',A21:'pcavoir',A22:'pcetre',A23:'refl',A24:'part',A25:'imp',A26:'cod',A27:'yen',A29:'fut',B10:'imppc',B11:'cond',B12:'subj',B13:'rel',B14:'pqp',B15:'si',B16:'double',B17:'ger',B18:'conn'};
function migrate(src){const g=(k,d)=>{try{const v=src('fr_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}};
 const st=g('stats',null),sk=g('streak',null),seen=g('seen',null),plan=g('plan',null);if(!st&&!sk&&!seen&&!plan&&!g('labo',null))return false;
 if(st&&st.n){LS.set('stats',{n:st.n,ok:st.ok,t:st.t||{}});LS.set('xp',{t:st.ok*2+st.n,d:{},b:{},g:{}})}
 if(seen)LS.set('seen',seen);const w=g('wrong',[]);if(w.length)LS.set('bud',Object.fromEntries(w.map(id=>[id,[0,dkey()]])));
 if(sk&&sk.last){const days={};const d=new Date(sk.last+'T12:00');for(let i=0;i<Math.max(1,sk.n||1);i++){days[dkey(d)]=1;d.setDate(d.getDate()-1)}LS.set('days',days);LS.set('beststreak',sk.best||sk.n||0)}
 if(plan){const r={};for(const k in plan)if(PLANMAP[k])r[PLANMAP[k]]=1;LS.set('read',r);LS.set('planold',plan)}
 for(const k of ['labo','gw','gbest','draft0','draft1','draft2','draft3']){const v=g(k,null);if(v!=null)LS.set(k,v)}
 const c={};const th=g('theme','');if(th)c.theme=th;const r=g('rate',0);if(r)c.rate=r<.85?.8:1;LS.set('cfg',Object.assign(c,LS.get('cfg',{})));return true}
let migrated=false;if(!LS.get('mig',0)){migrated=migrate(k=>LS.raw(k));LS.set('mig',1)}
/* ---------- pengaturan & bahasa menu ---------- */
const CFG=Object.assign({name:'',level:'A1',date:'',goal:100,lang:'id',theme:'auto',vsex:'f',accent:'FR',rate:1,sfx:1,aide:1,ava:'lulu'},LS.get('cfg',{}));if(!LANGS[CFG.lang])CFG.lang='id';
const saveCfg=()=>LS.set('cfg',CFG);let UI={},CE=[];
function setLang(){const a=MENU[CFG.lang].split('|');MK.forEach((k,i)=>UI[k]=a[i]);CE=CELT[CFG.lang].split('|');const h=document.documentElement;h.lang=CFG.lang;h.dir=CFG.lang==='ar'?'rtl':'ltr'}setLang();
const T=k=>UI[k]||k;
/* arti dan petunjuk mengikuti bahasa pilihan. Prancis: tidak perlu arti. */
const IDM=()=>CFG.lang==='id'||CFG.lang==='ms';
const L=s=>{if(!s||CFG.lang==='fr')return'';if(IDM())return s;const t=D.tr||{};return(t[CFG.lang]&&t[CFG.lang][s])||(t.en&&(t.en[s]||t.en[s.replace(/\*/g,'')]))||(/^[\d\s]+$/.test(s)?s:'')};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tr=s=>{const t=L(s);return t?`<span class="tr" lang="${IDM()?'id':(D.tr||{})[CFG.lang]?CFG.lang:'en'}" dir="auto">${mdt(t)}</span>`:''};
const mdt=s=>esc(s).replace(/\*(.+?)\*/g,(m,t)=>/^-|→|\+|…|\/|^[^a-zà-ÿ]*$/i.test(t)?`<b lang="fr" dir="ltr">${t}</b>`:`<i class="t" lang="fr" dir="ltr" data-say="${t}">${t}</i>`);
/* teks Prancis: *kata* bisa ditekan */
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,(m,t)=>/^-|^\W*$/.test(t)?`<b>${t}</b>`:`<i class="t" data-say="${t}">${t}</i>`);
/* petunjuk berbahasa Prancis + terjemahannya */
const IN=k=>{const i=INK.indexOf(k),a=INS[CFG.lang];return CFG.lang==='fr'||i<0||!a?'':a.split('|')[i]};
const ins=(k,tag='p',c='ins')=>`<${tag} class="${c}"><span class="f" lang="fr">${esc(k)}</span>${IN(k)?`<span class="tr" dir="auto">${esc(IN(k))}</span>`:''}</${tag}>`;
/* teks penjelasan menurut bahasa menu: Prancis, Indonesia/Melayu, selain itu Inggris */
const E3=(f,i,e)=>CFG.lang==='fr'?f:IDM()?i:e;
const cbOn=()=>CFG.lang!=='fr';const cb=t=>cbOn()?`<span class="cb">${esc(caraBaca(t,!IDM()))}</span>`:'';
/* ---------- utilitas ---------- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},pick=a=>a[Math.random()*a.length|0],ri=(a,b)=>a+(Math.random()*(b-a+1)|0),uniq=a=>[...new Set(a)],p2=n=>String(n).padStart(2,'0');
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild};
const mmss=s=>{s=Math.max(0,Math.ceil(s));return p2(s/60|0)+':'+p2(s%60)},wait=ms=>new Promise(r=>setTimeout(r,ms));
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}
async function copy(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{document.execCommand('copy')}catch(x){}a.remove()}toast(T('copied'))}
const loading={},need=(...ns)=>Promise.all(ns.map(n=>D[n]?1:loading[n]||(loading[n]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='data-'+n+'.js';s.onload=()=>ok(1);s.onerror=()=>{delete loading[n];s.remove();no(new Error(n))};document.head.append(s)}))));
/* ---------- suara ---------- */
const synth=window.speechSynthesis;let VO=[],tok=0,curU=null;
const NOV=/eddy|flo\b|grandma|grandpa|mamie|papi|reed|rocko|sandy|shelley|jacques|albert|bahh|bells|boing|bubbles|cellos|wobble|fred|good news|bad news|jester|junior|kathy|organ|superstar|ralph|trinoids|whisper|zarvox/i;
const FEM=/audrey|aur[ée]lie|marie|virginie|aude|am[ée]lie|chantal|denise|hortense|julie|sylvie|ariane|charline|[ée]lo[iï]se|brigitte|c[ée]line|jacqueline|josephine|yvette|google fran|female|femme/i,MAL=/thomas|nicolas|henri|paul|claude|antoine|jean|fabrice|g[ée]rard|alain|jerome|maurice|yves|daniel|male\b|homme/i;
const vl=v=>v.lang.replace('_','-');function loadV(){if(!synth)return;const v=synth.getVoices().filter(x=>/^fr/i.test(x.lang)&&!NOV.test(x.name));if(v.length){VO=v;document.dispatchEvent(new Event('voix'))}}
if(synth){loadV();try{synth.addEventListener('voiceschanged',loadV)}catch(e){synth.onvoiceschanged=loadV}let n=0;const iv=setInterval(()=>{loadV();if(VO.length||++n>20)clearInterval(iv)},300)}
const accents=()=>uniq(['FR',...VO.map(v=>vl(v).slice(3).toUpperCase())].filter(a=>/^(FR|CA|BE|CH)$/.test(a)));
function voice(sex,acc=CFG.accent){if(!VO.length)loadV();const sc=v=>(vl(v).toUpperCase()==='FR-'+acc?100:vl(v)==='fr-FR'?60:10)+((sex==='f'?FEM:MAL).test(v.name)?40:(sex==='f'?MAL:FEM).test(v.name)?-40:0)+(/premium/i.test(v.name+v.voiceURI)?12:/enhanced|améli|ditingkat/i.test(v.name+v.voiceURI)?8:0)+(/audrey|thomas/i.test(v.name)?4:0);const v=VO.slice().sort((a,b)=>sc(b)-sc(a))[0];return{v,ok:v&&(sex==='f'?FEM:MAL).test(v.name)}}
const clean=t=>digits2words(String(t).replace(/<[^>]+>/g,'').replace(/\((e|s|es|ne)\)/g,'').replace(/[‿*()]/g,'').replace(/ [/→] /g,', ').replace(/…|\.\.\.|_+/g,', ').replace(/’/g,"'").replace(/\bMme\b/g,'madame'));
function stopSay(){tok++;try{synth&&synth.cancel()}catch(e){}$$('.sb.on').forEach(b=>b.classList.remove('on'));$$('.ph.now').forEach(b=>b.classList.remove('now'))}
const chunk=t=>{const o=[];for(const s of t.match(/[^.!?]+[.!?]*\s*/g)||[t]){if(o.length&&(o[o.length-1]+s).length<180)o[o.length-1]+=s;else o.push(s)}return o};
async function speak(parts,{rate=CFG.rate,onpart,gap=180}={}){if(!synth){toast(T('noVoice'));return false}stopSay();const my=tok;await wait(60);if(!VO.length)loadV();if(!VO.length&&synth.getVoices().length)toast(T('noVoice'));const pit={};
 for(const [i,p] of parts.entries()){if(my!==tok)return false;onpart&&onpart(i);const sex=p.v||CFG.vsex,r=voice(sex);let pitch=r.ok||!p.v?1:sex==='f'?1.15:.85;if(p.who){if(pit[p.who])pitch=pit[p.who];else{const same=Object.values(pit).filter(x=>Math.abs(x-pitch)<.06&&p.v).length;if(same)pitch+=same*.09*(sex==='f'?1:-1);pit[p.who]=pitch}}
  for(const c of chunk(clean(p.t))){if(my!==tok)return false;await new Promise(res=>{const u=new SpeechSynthesisUtterance(c);curU=u;u.lang=r.v?vl(r.v):'fr-FR';if(r.v)u.voice=r.v;u.rate=rate*.94;u.pitch=Math.min(1.5,Math.max(.6,pitch));let dn=0;const t0=Date.now(),fin=()=>{if(!dn){dn=1;clearInterval(iv);res()}};u.onend=fin;u.onerror=fin;const iv=setInterval(()=>{const e=Date.now()-t0;if(my!==tok||e>2500&&!synth.speaking&&!synth.pending||e>c.length*260/rate+9000)fin()},250);synth.speak(u)})}
  if(my===tok)await wait(gap)}
 return my===tok}
const SLOW=.62;let unl=false;addEventListener('touchend',()=>{if(!unl&&synth){unl=true;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}catch(e){}}},{passive:true});
const say=(t,v='')=>`<span class="say"><button class="sb" data-say="${esc(t)}" data-v="${v}" aria-label="▶ ${esc(t)}">${ik('vol')}</button><button class="sb sl" data-say="${esc(t)}" data-v="${v}" data-slow="1" aria-label="${esc(T('slow'))}">${ik('slow')}</button></span>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;e.preventDefault();e.stopPropagation();speak([{t:b.dataset.say,v:b.dataset.v||undefined}],{rate:b.dataset.slow?SLOW:CFG.rate}).then(()=>b.classList.remove('on'));setTimeout(()=>b.classList.contains('sb')&&b.classList.add('on'),70)},true);
/* warna gender: artikel + kata benda */
function gcol(t){const G=(D.vocab&&D.vocab.gen)||{};const p=t.split(/(\s+|(?<=['’])|(?=[.,;:!?…)(»«]))/),ix=[];p.forEach((x,i)=>{if(x&&/[a-zà-ÿœ]/i.test(x))ix.push(i)});const cl={};
 ix.forEach((i,k)=>{const w=p[i].toLowerCase(),g=G[w]||G[w.replace(/[sx]$/,'')];if(!g)return;for(let b=1;b<=2&&k-b>=0;b++){const a=p[ix[k-b]].toLowerCase().replace('’',"'");if(/^(le|la|les|un|une|des|du|au|aux|ce|cet|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|l')$/.test(a)){if(/^(la|une|cette|ma|ta|sa)$/.test(a)&&g=='m'||/^(le|un|du|au|ce|cet)$/.test(a)&&g=='f')break;if(b==2&&!/^(petite?s?|grande?s?|bonn?e?s?|belle?s?|beaux?|nouve\w+|vieu\w+|vieille|jeunes?|première?|autres?|jolie?s?)$/.test(p[ix[k-1]].toLowerCase()))break;const c=/s$/.test(a)&&a!='sous'?'gp':'g'+g;for(let q=ix[k-b];q<=i;q++)cl[q]=c;break}}});
 return p.map((x,i)=>cl[i]?`<span class="${cl[i]}">${esc(x)}</span>`:esc(x||'')).join('')}
/* satu baris: Prancis di atas, arti di bawah */
const ph=(f,id,o={})=>`<div class="ph"><div>${o.who?`<span class="who">${esc(o.who)}</span>`:''}<span class="f" lang="fr">${o.html||gcol(f)}</span>${o.nocb?'':cb(o.say||f)}${id?tr(id):''}</div>${say(o.say||f,o.v)}</div>`;
/* huruf bisu (x) dan liaison ‿ */
const mute=s=>esc(s).replace(/\(([^)]+)\)/g,'<span class="mu">$1</span>').replace(/‿/g,'<span class="lia" aria-hidden="true"></span>');
/* ---------- bunyi lembut ---------- */
let AC=null;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function tone(f,t,d,to,v=.06,ty='sine'){const a=ac();if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d+.02)}catch(e){}}
const sfx=k=>{if(!CFG.sfx||document.body.classList.contains('exam'))return;k==='ok'?(tone(784,0,.12),tone(1175,.09,.2)):k==='no'?tone(300,0,.22,210,.05):k==='win'?[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.32)):tone(620,0,.05,740,.03)};
let amb=null;function ambient(on){if(amb){clearInterval(amb.iv);try{amb.s.stop()}catch(e){}amb=null}if(!on)return;const a=ac();if(!a)return;const b=a.createBuffer(1,a.sampleRate*3,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3*Math.min(1,i/4e3,(d.length-i)/4e3)}const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=560;g.gain.value=.08;s.connect(f).connect(g).connect(a.destination);s.start();amb={s,iv:setInterval(()=>{if(document.hidden)return;Math.random()<.5?tone(190,0,1.1,225,.014,'triangle'):[0,.14,.3].forEach(t=>tone(2300+Math.random()*500,t,.09,2700,.014))},2800)}}
/* ---------- catatan belajar ---------- */
const ST={stats:LS.get('stats',{n:0,ok:0,t:{}}),seen:LS.get('seen',{}),bud:LS.get('bud',{}),days:LS.get('days',{}),read:LS.get('read',{}),log:LS.get('log',[]),bloom:LS.get('bloom',0),xp:Object.assign({t:0,d:{},b:{},g:{}},LS.get('xp',{}))};
const flush=()=>{for(const k in ST)LS.set(k,ST[k])};addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
function streak(){let n=0,d=new Date();if(!ST.days[dkey(d)])d.setDate(d.getDate()-1);while(ST.days[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n}
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return dkey(d)},dueBuds=()=>Object.keys(ST.bud).filter(k=>ST.bud[k][1]<=dkey());
const lvl=x=>Math.floor(Math.sqrt(x/120))+1,lvlAt=l=>120*(l-1)**2;
const BD=[['b1','coccinelle','10 questions',()=>ST.stats.n>=10],['b2','papillon','100 questions',()=>ST.stats.n>=100],['b3','ours','500 questions',()=>ST.stats.n>=500],['b4','lapin','3 jours',()=>streak()>=3],['b5','herisson','7 jours',()=>streak()>=7],['b6','cerf','30 jours',()=>streak()>=30],['b7','tortue','10 leçons',()=>Object.keys(ST.read).length>=10],['b8','renard','6 jeux',()=>Object.keys(ST.xp.g).length>=6],['b9','canard','10 fleurs',()=>ST.bloom>=10],['b10','chien','1 examen blanc',()=>LS.get('hist',[]).length>=1],['b11','loutre','50 cartes',()=>Object.values(LS.get('srs',{})).filter(x=>x[0]>=4).length>=50],['b12','souris','4 chapitres',()=>Object.keys(LS.get('story',{})).length>=4]];
function badges(){let n=0;BD.forEach(b=>{if(!ST.xp.b[b[0]]&&b[3]()){ST.xp.b[b[0]]=dkey();n=b}});if(n)setTimeout(()=>toast(T('badges')+': '+(L(TIT[n[2]])||n[2])),900)}
let SX=0;function addXP(n){const k=dkey();ST.xp.t+=n;ST.xp.d[k]=(ST.xp.d[k]||0)+n;ST.days[k]=ST.days[k]||1;SX+=n;badges();clearTimeout(addXP.t);addXP.t=setTimeout(flush,250)}
/* misi harian */
const MQ=[['ans','mAns',20,'#/drill','herisson'],['less','mLess',1,'#/learn','mouton'],['game','mGame',2,'#/arena','renard'],['voc','mVoc',10,'#/drill?t=vf','ours'],['combo','mCombo',5,'#/drill','lapin'],['lis','mLis',5,'#/learn/oral','chauve'],['story','mStory',1,'#/story','escargot']];
let DQ=LS.get('dq',{});function dq(){if(DQ.d!==dkey()){let x=+dkey().replace(/-/g,'');const a=[];while(a.length<3){x=(x*48271)%2147483647;const i=x%MQ.length;if(!a.includes(i))a.push(i)}DQ={d:dkey(),q:a,c:{},ok:{}};LS.set('dq',DQ)}return DQ}
function hit(k,n=1,abs){const q=dq();q.c[k]=abs?Math.max(q.c[k]||0,n):(q.c[k]||0)+n;for(const i of q.q){const m=MQ[i];if(m[0]===k&&!q.ok[k]&&q.c[k]>=m[2]){q.ok[k]=1;setTimeout(()=>{addXP(20);SX-=20;toast('✓ '+T(m[1])+' · +20 XP')},900)}}LS.set('dq',q)}
/* Lulu kecil bereaksi */
let combo=0,lt;function petite(ok){if(document.body.classList.contains('exam'))return;const m=pick(ok?CE.slice(15,19):CE.slice(19,23)),k=$('#lu');k.innerHTML=`<p>${esc(ok&&combo>2?combo+' × '+m:m)}</p>`+lulu(ok?pick([['joy',150,150,{l:8}],['wink',24,140,{t:-6}],['wow',150,150,{l:8}]]):pick([['shy',-26,-26,{t:-5}],['oops',20,40,{t:5}],['bold',118,118,{d:['band']}]]),72);k.classList.add('on');clearTimeout(lt);lt=setTimeout(()=>k.classList.remove('on'),1500)}
function record(it,ok,mine=''){const t=it.type,s=ST.stats,c=s.t[t]=s.t[t]||[0,0];s.n++;c[0]++;if(ok){s.ok++;c[1]++}ST.days[dkey()]=(ST.days[dkey()]||0)+1;
 if(it.id){const a=ST.seen[t]=ST.seen[t]||[];if(!a.includes(it.id))a.push(it.id);if(it.rnd&&a.length>300)a.splice(0,a.length-300);const b=ST.bud[it.id];if(ok){if(b){b[0]++;b[1]=addDays([1,3,7][b[0]-1]||7);if(b[0]>=3){delete ST.bud[it.id];ST.bloom++}}}else ST.bud[it.id]=[0,dkey()]}
 if(!ok){ST.log.unshift({d:dkey(),t,q:(it.plain||it.q||it.listen||'').replace(/<[^>]+>/g,'').slice(0,180),m:String(mine).slice(0,100),a:String(it.ans||'').slice(0,140),n:''});ST.log.length=Math.min(ST.log.length,200)}
 combo=ok?combo+1:0;addXP(ok?4:1);hit('ans');if(ok){hit('combo',combo,1);if(/^(vf|vi|vl|vg|vt)$/.test(t)||t==='voc')hit('voc');if(it.lis)hit('lis')}sfx(ok?'ok':'no');petite(ok)}
/* ---------- perayaan akhir sesi ---------- */
let lastC='';const CC=['miel','lav','ciel','terre','creme'];
function confetti(){if(!MOVE)return;const c=el('<div class="conf" aria-hidden="true"></div>');for(let i=0;i<38;i++)c.append(el(`<i style="left:${ri(0,100)}%;background:${pick(['#a48bd8','#f7c948','#d07f5d','#87ab74','#6f9fd0'])};animation-delay:${Math.random()*.6}s"></i>`));document.body.append(c);setTimeout(()=>c.remove(),3e3)}
function cele(r,o={}){const x=o.x??SX;SX=0;let k=r>=1&&!o.low?0:x>=45?0:x>=30?1:x>=17?2:x>=8?3:4;const sc=pick(SCN[k].filter(s=>JSON.stringify(s)!==lastC));lastC=JSON.stringify(sc);stopSay();$$('.cele').forEach(e=>e.remove());
 const c=el(`<div class="cele ${CC[k]}" role="dialog" aria-modal="true" data-k="${k}"><div class="cw">${lulu(sc)}<b class="cm" dir="auto">${esc(CE[k*3+ri(0,2)])}</b><div class="sign"><div><b dir="ltr">+<span>0</span></b><small>XP</small></div>${r==null?'':`<div><b>${Math.round(r*100)}%</b><small>${T('acc')}</small></div>`}<div><b>${streak()}</b><small>${T('streak')}</small></div></div><button class="btn wide">${T('go')}</button></div>${HILL}</div>`);document.body.append(c);if(k<2)confetti();sfx(k<3?'win':'ok');const n=$('.sign span',c),t0=Date.now(),iv=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/800);n.textContent=Math.round(x*p);if(p>=1)clearInterval(iv)},40);const b=$('.btn',c);b.focus({preventScroll:true});b.onclick=()=>{c.remove();o.then&&o.then()}}
