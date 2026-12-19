// Each layer only stores axes the user has touched. Unset axes follow the library.
const bubbleDefaults={glass:38,round:86,pulse:22,mode:'contact'};
const recipes={Quiet:{glass:12,round:30,pulse:0,mode:'off'},Soft:bubbleDefaults,Bouncy:{glass:88,round:100,pulse:88,mode:'breathe'}};
const motionStyles={off:'--bubble-rest:none;--bubble-contact:none;--bubble-lift:0px;--bubble-press:1;',contact:'--bubble-rest:none;--bubble-contact:bubble-breathe;--bubble-lift:-2px;--bubble-press:.97;--bubble-time:.86s;--bubble-repeat:1;',breathe:'--bubble-rest:bubble-breathe;--bubble-contact:bubble-breathe;--bubble-lift:-2px;--bubble-press:.97;--bubble-time:3.6s;--bubble-repeat:infinite;'};
const studio=!!$('#folders'),axes=['glass','round','pulse'],configKey='bubble-traits-v1';
let layers={},scope=studio?'all':chosen.id,saveURL;
try{layers=JSON.parse(localStorage.getItem(configKey)||'{}')||{}}catch{}
const bubbleStyle=document.createElement('style');document.head.append(bubbleStyle);
const controls=document.createElement('div');controls.id='traits';
controls.innerHTML=`<div class="bar"><span>Bubble traits</span><button id="restore">Reset</button></div><div class="knobs"><select id="scope" aria-label="Edit traits for"><option value="all">All components</option>${components.map(c=>`<option value="${c.id}">${c.title}</option>`).join('')}</select><div class="preset">${Object.keys(recipes).map(k=>`<button data-preset="${k}">${k}</button>`).join('')}</div>${axes.map((k,i)=>`<div><label for="trait-${k}">${['Transparency','Roundness','Pulse depth'][i]}<output id="val-${k}"></output></label><input type="range" id="trait-${k}" min="0" max="100"></div>`).join('')}<label>Motion<select id="motion"><option value="off">Off</option><option value="contact">On hover</option><option value="breathe">Breathe</option></select></label><small id="traitHint"></small></div>`;
if(studio)$('#scene').before(controls);else $('#placement').after(controls);
const values=id=>({...bubbleDefaults,...layers.all,...layers[id]});
function themeCSS(){const aero=document.documentElement.style.getPropertyValue('--aero')||'.45';let text=`/* Bubble UI · current mix */\n:root{--aero:${aero}}\n`;
 for(const id of ['all',...components.map(c=>c.id)]){if(id!=='all'&&!layers[id])continue;const mix=values(id);const selector=id==='all'?'.rp':'.rp-'+id;
 text+=selector+'{'+axes.filter(k=>id==='all'||Object.hasOwn(layers[id],k)).map(k=>`--bubble-${k}:${mix[k]/100};`).join('')+((id==='all'||layers[id].mode||'pulse' in layers[id]||'pulse' in (layers.all||{}))?motionStyles[mix.pulse===0?'off':mix.mode]:'')+'}\n'}return text}
function mixedCSS(){return cssText+'\n'+themeCSS()}
function applyTheme(){bubbleStyle.textContent=themeCSS();try{localStorage.setItem(configKey,JSON.stringify(layers))}catch{}
 if(saveURL)URL.revokeObjectURL(saveURL);saveURL=URL.createObjectURL(new Blob([mixedCSS()],{type:'text/css'}));for(const a of all('a[download]'))if(a.getAttribute('href')==='bubble.css'||a.download==='bubble.css'){a.download='bubble.css';a.href=saveURL}
}
function showTraits(){const mix=values(scope),local=layers[scope]||{},meta=components.find(c=>c.id===scope);$('#scope').value=scope;$('#motion').value=mix.mode;
 for(const k of axes){const input=$('#trait-'+k);input.value=mix[k];input.style.setProperty('--fill',mix[k]+'%');input.parentElement.hidden=!!meta&&!meta.traits.axes.includes(k);input.disabled=k==='pulse'&&mix.mode==='off';$('#val-'+k).value=mix[k]+'%';input.previousElementSibling.classList.toggle('modified',scope!=='all'&&k in local)}
 $('#restore').textContent=scope==='all'?'Reset all':'Inherit';$('#traitHint').textContent=matchMedia('(prefers-reduced-motion: reduce)').matches?'Motion paused by your system.':scope==='all'?`${Object.keys(layers).filter(k=>k!=='all').length} custom mixes · local settings take priority.`:`${meta.title} · ${layers[scope]?'custom mix':'using library settings'}`;
}
function change(patch){layers[scope]={...layers[scope],...patch};applyTheme();showTraits()}
function replay(){if(values(scope).mode!=='contact')return;const selector=scope==='all'?'.rp':'.rp-'+scope;for(const el of all(studio?`.stage > ${selector}`:`#preview > ${selector}`)){el.classList.remove('bubble-test');void el.offsetWidth;el.classList.add('bubble-test');clearTimeout(el.pulseTimer);el.pulseTimer=setTimeout(()=>el.classList.remove('bubble-test'),950)}}
for(const k of axes){const input=$('#trait-'+k);input.oninput=()=>change({[k]:input.valueAsNumber});input.onchange=replay}
$('#motion').onchange=e=>{change({mode:e.target.value,...(e.target.value!=='off'&&!values(scope).pulse?{pulse:22}:{})});replay()};
$('#restore').onclick=()=>{if(scope==='all')layers={};else delete layers[scope];applyTheme();showTraits()};
for(const b of all('[data-preset]'))b.onclick=()=>{change(recipes[b.dataset.preset]);replay()};
$('#scope').onchange=e=>{scope=e.target.value;showTraits();if(scope!=='all'){const card=$(`[data-key="${scope}"]`);if(card.hidden)$('#reset').click();card.click();if(innerWidth>805)card.scrollIntoView({block:'nearest'});replay()}};
if(studio){$('#level').addEventListener('input',applyTheme);all('[data-value]').forEach(b=>b.addEventListener('click',applyTheme));for(const card of all('.card'))card.addEventListener('dblclick',e=>{if(e.target.closest('input,button,label,a,summary'))return;scope=card.dataset.key;showTraits()})}
else window.addEventListener('hashchange',()=>{scope=chosen.id;showTraits()});
window.addEventListener('pageshow',()=>{try{layers=JSON.parse(localStorage.getItem(configKey)||'{}')||{}}catch{}applyTheme();showTraits()});
window.addEventListener('storage',e=>{if(e.key===configKey){layers=JSON.parse(e.newValue||'{}');applyTheme();showTraits()}});
applyTheme();showTraits();
