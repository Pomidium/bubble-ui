// A shared command strip and pane-specific controls.
const navIcons=['M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2Q2 12 12 22Q22 12 12 2','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M2 4h20v14H2zM7 21h10M12 18v3','M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14'];
all('#nav a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',icon(navIcons[i],18)));
if($('#folders')){
 const colors=['#1484bb','#0b90ca','#8050cf','#009581','#d77915'];
 all('#groups button').forEach((b,i)=>{const match=components.filter(c=>c.group===b.dataset.group);b.style.setProperty('--folder',colors[i]);b.textContent=i?b.dataset.group:'All components';b.insertAdjacentHTML('afterbegin',icon(i?'M2 6h8l2 2h10v12H2zM2 11h20':navIcons[1],18));b.insertAdjacentHTML('beforeend',`<small>${i?match.length:components.length}</small>`)});
 function pick(card){all('.card').forEach(el=>{el.classList.toggle('selected',el===card);el.querySelector('.stage').classList.toggle('is-selected',el===card);el.querySelector('.stage').classList.add('bu-well');el.querySelector('.caption').setAttribute('aria-current',el===card?'true':'false')});const c=components.find(c=>c.id===card?.dataset.key);$('#selection b').textContent=c?.title||'No selection';$('#selection span').textContent=c?.placement?.rule||'';$('#selection a').hidden=!c;if(c)$('#selection a').href=c.url}
 for(const card of all('.card')){for(const ev of ['focusin','pointerdown'])card.addEventListener(ev,()=>pick(card));const c=components.find(c=>c.id===card.dataset.key);card.insertAdjacentHTML('beforeend',`<div class="description"><b>${c.group}</b> · ${c.placement?.role||''}<br>${c.placement?.rule||''}</div>`);card.onclick=e=>{if(!e.target.closest('button,label,input,a,summary'))pick(card)}}
 document.addEventListener('filtered',()=>{pick($('.card:not([hidden])'));$('.sheet').scrollTop=0});pick($('.card'));
 function mode(m){$('#collection').dataset.mode=m;for(const b of all('#modes button'))b.setAttribute('aria-pressed',b.dataset.mode===m);$('.sheet').scrollTop=0}
 for(const b of all('#modes button')){b.insertAdjacentHTML('afterbegin',icon(b.dataset.mode==='icons'?navIcons[1]:'M3 6h18M3 12h18M3 18h18',15));b.onclick=()=>mode(b.dataset.mode)}mode('icons');
 $('#rules').innerHTML=components.map(c=>`<details><summary>${c.title}</summary>${c.placement?.rule||''} <a href="${c.url}">View in Atlas</a></details>`).join('');
 const moveMix=()=>document.body.dataset.page==='library'?$('#folders .bar:nth-of-type(3)').after($('.mix')):$('#quick').append($('.mix'));window.addEventListener('hashchange',moveMix);moveMix()
}else{
 for(const title of all('#list h3')){const button=document.createElement('button');button.textContent=title.textContent;button.setAttribute('aria-expanded','true');title.replaceChildren(button);button.onclick=()=>{const closed=title.parentElement.classList.toggle('closed');button.setAttribute('aria-expanded',!closed)}}
 $('#find input').addEventListener('input',()=>all('#list .closed h3 button').forEach(b=>b.click()));
}
if($('#guide')){
 $('#rules').insertAdjacentHTML('beforebegin',`<section id="example" aria-label="Sound settings example"><div class="rp-tools"><b>Menu sound</b><span class="rp rp-tag" role="status">Enabled</span></div><div class="settings"><label class="rp rp-switch"><input id="enabled" type="checkbox" role="switch" checked>Play menu sounds</label><fieldset class="rp-dependent"><label class="rp-setting" for="volume">Volume<input class="rp rp-range" type="range" id="volume" value="65"><output for="volume"></output></label></fieldset><div class="rp-commands"><span role="status"></span><button id="defaults" class="rp rp-pill">Reset</button></div></div></section>`);
 const enabled=$('#enabled'),vol=$('#volume');function sound(){const on=enabled.checked;$('#example fieldset').disabled=!on;$('#example').classList.toggle('off',!on);$('#example .rp-tag').textContent=on?'Enabled':'Muted';$('#example output').value=vol.value+'%';$('#example .rp-commands span').textContent=on?'Preview only · '+vol.value+'%':'Volume unavailable'}enabled.onchange=vol.oninput=sound;$('#defaults').onclick=e=>{e.stopPropagation();enabled.checked=true;vol.value=65;sound()};sound()
}
