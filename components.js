// Browser registry. Add [id, title, group, usage, HTML] to the array below.
const icon=(path,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const home=icon('M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',24),search=icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6'),grid=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'),copyIcon=icon('M8 8h12v13H8zM15 5V3H3v13h2',17);
function landscape(id,banner=false){return `<svg aria-hidden="true" viewBox="0 0 800 170" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="sky${id}" x2="0" y2="1"><stop stop-color="#159eea"/><stop offset=".68" stop-color="#87e7ff"/><stop offset="1" stop-color="white"/></linearGradient>
<linearGradient id="grass${id}" x2="0.25" y2="1"><stop stop-color="#f0ff7d"/><stop offset=".4" stop-color="#9ee32a"/><stop offset="1" stop-color="#40ab37"/></linearGradient>
<radialGradient id="orb${id}" cx="45%" cy="42%" r="60%"><stop stop-color="white" stop-opacity="0"/><stop offset=".72" stop-color="#0fbaff" stop-opacity=".24"/><stop offset=".91" stop-color="#c5ffff" stop-opacity=".66"/><stop offset="1" stop-color="#fff"/></radialGradient></defs>
<rect width="800" height="170" fill="url(#sky${id})"/>
${[[225,93,1],[525,75,.65],[740,83,1.4],[365,53,.45]].map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" fill="white" opacity=".78" d="M-90 0Q-83-10-60-9Q-52-26-28-19C-25-52 25-55 30-23Q57-28 61-9Q88-8 95 0Z"/>`).join('')}
<path fill="#73c98b" d="M0 138Q300 65 590 142L800 100V170H0"/><path fill="url(#grass${id})" d="M0 150C295 210 490 60 800 118V170H0"/><path fill="url(#grass${id})" d="M0 115Q190 73 450 152Q620 191 800 130V170H0"/>
<path fill="#fff" opacity=".3" d="M0 35Q400 270 800 26Q423 234 0 35"/><path stroke="white" opacity=".75" fill="none" d="M0 66Q430 249 800 10"/>
${(banner?[[442,75,32],[482,32,11],[395,118,13],[762,51,22],[347,42,7],[515,136,6]]:[[435,61,29],[483,28,9]]).map(([x,y,r])=>`<g transform="translate(${x} ${y}) scale(${r/(banner?39:30)} 1)"><ellipse rx="30" ry="${r}" fill="url(#orb${id})" stroke="#fff9"/><ellipse cy="${-r*.6}" cx="-7" rx="12" ry="${r*.18}" fill="white" opacity=".9" transform="rotate(-16)"/></g>`).join('')}</svg>`}
const tile=(name,n,art,href='#menu')=>`<a class="rp rp-tile" href="${href}">${art}<small>${name}<b>${String(n).padStart(2,'0')}</b></small></a>`;
const clock='<div class="rp rp-clock"><time datetime="07:42">7:42</time>Sat, Oct 10</div>';
const components=[
['tile','Channel tile','Navigation','Replace the artwork, label, number and destination. Keep the preview close to 16:9.',tile('Meadow',1,landscape('tile').replace('0 0 800 170','270 0 300 170'))],
['pill','Pill button','Controls','Use for the main action. Connect a click handler or change to type="submit" in a form.','<button type="button" class="rp rp-pill">Start</button>'],
['switch','Toggle switch','Inputs','Read input.checked for the setting. Keep a visible label.','<label class="rp rp-switch"><input type="checkbox" role="switch" checked>Sound</label>'],
['orb','Orb button','Controls','A single icon action. Replace the accessible name with the action. Connect a click handler.',`<button type="button" class="rp rp-orb" aria-label="Home">${home}</button>`],
['tabs','Segmented control','Inputs','Use a unique radio group name per instance. Listen for change to update the view.','<div class="rp rp-tabs" role="group" aria-label="View"><label><input type="radio" name="view" value="grid" checked><span>Grid</span></label><label><input type="radio" name="view" value="list"><span>List</span></label></div>'],
['field','Search field','Inputs','Wire input to your filtering function or place inside a search form.',`<label class="rp rp-field">${search}<input type="search" name="q" placeholder="Search…" aria-label="Search"></label>`],
['range','Aqua slider','Inputs','Use input.valueAsNumber. Set min, max and step for your units.','<input class="rp rp-range" type="range" min="0" max="100" value="65" aria-label="Volume">'],
['tag','Status light','Display','Use text alongside the light. Change the gradient when changing the state.','<span class="rp rp-tag" role="status">Online</span>'],
['clock','Dock clock','Display','Static time sample. Update time and datetime together from local time for a live clock.',clock],
['dots','Page dots','Navigation','Name each radio group uniquely. Bind change to your page index.',`<div class="rp rp-dots" role="group" aria-label="Pages">${[1,2,3,4].map(n=>`<input type="radio" name="pages" value="${n}" aria-label="Page ${n}" ${n===1?'checked':''}>`).join('')}</div>`],
['fold','Disclosure','Controls','Native details supports keyboard and pointer activation. Replace the body with secondary information.','<details class="rp rp-fold"><summary>Details</summary><div>12 channels available</div></details>'],
['dock','Silver dock','Navigation','Place at the bottom of the layout. Replace both links and the center label.',`<nav class="rp rp-dock" aria-label="Dock"><a href="#library" aria-label="Home">${home}</a>Menu<a href="#menu" aria-label="Channels">${grid}</a></nav>`]
].map(([id,title,group,usage,html])=>({id,title,group,usage,html}));
