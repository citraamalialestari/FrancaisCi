'use strict';
theme();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);tabs();
(()=>{const s=$('#splash');s.innerHTML=scene()+lulu(['joy',140,150,{w:16}],240)+`<b lang="fr">Français Cifocus<span dir="auto">${esc(CFG.name?'Bonjour, '+CFG.name+' !':'Bonjour !')}</span></b>`;let g=0;const bye=()=>{if(g)return;g=1;s.classList.add('off');setTimeout(()=>s.remove(),450)};s.onclick=bye;setTimeout(bye,2100)})();
document.addEventListener('voix',()=>{if(location.hash==='#/profil'&&!/INPUT/.test(document.activeElement.tagName)&&scrollY<200)R.profil()});
/* tautan lama (#gram, #angka, …) */
(()=>{const h=location.hash;if(h&&!h.startsWith('#/')){const k=h.slice(1).split('/')[0];location.replace('#/'+({pron:'learn/pron',angka:'learn/A1/nombres',gram:'learn',vocab:'vocab',poli:'learn/A1/tuvous',speak:'learn/prodO',write:'learn/prodE',read:'learn/oral',cult:'learn/culture',quiz:'drill',plan:'plan',set:'profil'}[k]||'home'))}})();
(CFG.lang==='fr'||IDM()?Promise.resolve():need('tr').catch(()=>{})).then(go);
if('serviceWorker' in navigator&&/^http/.test(location.protocol))addEventListener('load',()=>{const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js',{scope:'./'}).then(r=>{r.update().catch(()=>{})}).catch(()=>{});navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.v&&e.data.v!==VER&&had&&/^#\/(home)?$/.test(location.hash||'#/')){flush();location.reload()}})});
