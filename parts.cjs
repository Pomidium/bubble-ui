// Agent vocabulary. A part may describe a pattern, not a DOM node. Only className is executable CSS.
const parts={};
function part(id,axis,rule,className,children=[]){
 if(parts[id])throw Error('Duplicate part '+id);
 parts[id]={axis,rule,...(className?{className}:{}),...(children.length?{children}:{}),usedBy:[]};
}
part('base','foundation','One root. Supplies type, color, material variables, focus and motion.','rp',['type','focus','pulse']);
part('type','typography','Inter or system sans, medium labels. Keep glyph opacity independent of glass.');
part('focus','interaction','Preserve keyboard focus and a visible ring. Never put a second control inside a link or button.');
part('pulse','motion','Decorative scale, never reflow. Respect reduced motion. Do not pulse while dragging a range.');
part('row','layout','Place adjacent peers on one line; allow wrapping in constrained containers.','bu-row');
part('stack','layout','Preview above caption. Use for a single vertical reading order.','bu-stack');
part('center','layout','Center one glyph in both dimensions.','bu-center');
part('flanks','layout','Keep navigation at both edges and information in the middle.');
part('setting','layout','Label, input, output in that order. Give remaining space to the input.','rp-setting');
part('dependent','layout','Indent the controlled group 16px. Disable unavailable fields in place.','rp-dependent');
part('toolbar','layout','Local actions, trailing group pushed to the far edge.','rp-tools');
part('commands','layout','Align commit and alternate actions at the trailing edge of their scope.','rp-commands');
part('split','layout','Source aside beside a flexible work area. Wrap when narrow.','rp-split');
part('cap','shape','Content-width rounded body; inset 9px by 16px.','bu-cap');
part('disc','shape','Equal axes. Default diameter 44px, override --bu-size.','bu-disc');
part('panel','shape','Rounded rectangle that follows its contents. Inner radius approximately outer radius minus inset.');
part('track','shape','Long axis is the value axis. Keep endpoints stable.');
part('thumb','indicator','Movable handle tied to input value. Keep native dragging.');
part('arch','shape','Shallow convex top with one accent line.');
part('film','optics','Top reflection and faint lower tint. CSS var(--film).');
part('gloss','optics','Light from above. CSS var(--shine); driven by Aero.');
part('tint','optics','Tint the body, never the foreground. CSS var(--ice).');
part('glass','material','Layer film then gloss over a tinted body. CSS var(--clear).',null,['film','gloss','tint']);
part('rim','optics','One pale inner edge, thin contrasting outer edge. CSS var(--rim) and var(--bead).');
part('lift','depth','Inset top highlight and small downward shadow. CSS var(--lift).');
part('raised','material','A glass face with a rim and lift. Combine with exactly one outer shape.','bu-surface',['glass','rim','lift']);
part('window','material','One translucent workspace over scenery, not a window per item.','bu-window',['panel','rim']);
part('well','material','Recess the preview only. Use is-selected with real selection semantics.','bu-well',['panel','gloss']);
part('dot','indicator','Small illuminated bead, --bu-dot diameter and --bu-light color. Pair with text or a noncolor cue.','bu-dot',['film']);
part('number','typography','Tabular numerals for changing values.','bu-number');
part('label','content','Visible, stable and specific name.');
part('glyph','content','Hide decorative SVG from assistive technology. Name icon-only controls on the control.');
part('art','content','16:9 preview. Use unique paint IDs when repeated.');
part('count','content','Short secondary number, never the only label.');
part('body','content','Secondary content; no competing primary action.');
part('binary','state','Two states. Derive visuals and accessible state from a single value.');
part('exclusive','state','One value from a finite set. Assign one unique radio group name per instance.');
part('bounded','state','Clamp and snap a number to the permitted range.');
part('text','state','String including the empty string. Clearing restores the collection.');
part('instant','state','Fire once on activation. No persistent pressed state.');
part('reflect','state','Read-only view of a supplied value.');
part('command','behavior','button type=button; native Enter/Space activation.',null,['instant']);
part('navigate','behavior','a with real href; preserve native navigation.');
part('preference','behavior','Labeled checkbox with role=switch. Read checked on change.',null,['binary']);
part('latch','behavior','button type=button with stable name and aria-pressed. Update aria-pressed on click.','bu-toggle',['binary']);
part('reveal','behavior','details with summary first. Use native open/toggle, not checked.',null,['binary']);
part('choose','behavior','Labeled native radios. Arrow keys select. Do not call them ARIA tabs.',null,['exclusive']);
part('adjust','behavior','Labeled input type=range. Read valueAsNumber on input.',null,['bounded']);
part('find','behavior','Labeled input type=search; filter on input.',null,['text']);
part('announce','behavior','role=status, polite updates for meaningful changes.',null,['reflect']);
part('time','behavior','time with paired machine-readable datetime. Do not announce every tick.',null,['reflect']);
part('destinations','behavior','Named nav landmark with independent anchors.',null,['navigate']);
part('handle','motif','Track plus one moving thumb. Position depends on the state model.',null,['track','thumb']);
part('beacon','motif','An indicator and its text, not a standalone action.',null,['row','dot','label']);
part('medallion','motif','Centered icon with a circular glass hit surface.',null,['disc','center','raised','glyph']);
const recipes={};
function recipe(id,behavior,shape,layout,face,slots){recipes[id]={behavior,shape,layout,face,slots}}
// Slots describe ordered regions. Their parts are analogues, not extra classes to add to existing components.
recipe('tile','navigate','panel','stack',['raised'],[['preview','art'],['caption','row','label','count']]);
recipe('pill','command','cap','center',['raised'],[['title','label']]);
recipe('switch','preference',null,'row',[],[['control','handle','gloss','disc'],['title','label']]);
recipe('orb','command','disc','center',['raised'],[['symbol','glyph']]);
recipe('tabs','choose','cap','row',[],[['option[]','cap','label'],['active','raised']]);
recipe('field','find','cap','row',['raised'],[['leading','glyph'],['query','label']]);
recipe('range','adjust','track',null,[],[['slider','handle'],['grip','disc','gloss']]);
recipe('tag','announce','cap','row',['raised'],[['message','beacon']]);
recipe('clock','time',null,'stack',[],[['time','number'],['date','label']]);
recipe('dots','choose',null,'row',[],[['page[]','disc','gloss','label']]);
recipe('fold','reveal',null,'stack',[],[['summary','cap','raised','label'],['content','body']]);
recipe('dock','destinations','arch','flanks',['glass'],[['leading','medallion'],['center','body'],['trailing','medallion']]);
const parameters={
 aero:{css:'--aero',default:0.45,formula:'lift px = 1 + 4a; blur px = 2 + 9a; shadow alpha = .06 + .18a'},
 glass:{css:'--bubble-glass',default:0.38,formula:'backdrop blur px = 6g on raised faces'},
 round:{css:'--bubble-round',default:0.86,formula:'cap radius px = min(6 + 29r, width/2, height/2); discs stay circular'},
 pulse:{css:'--bubble-pulse',default:0.22,formula:'peak scale = (1 + .075p, 1 + .095p); minimum = 1 - .022p'}
};
const examples={
 mute:{inspiredBy:['switch','pill','tag'],behavior:'latch',shape:'cap',layout:'row',face:['raised'],slots:[['message','beacon']],html:'<button type="button" class="rp bu-toggle bu-cap bu-row bu-surface" aria-pressed="false"><span class="bu-dot" aria-hidden="true"></span>Mute</button>',setup:'button.addEventListener("click", () => button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true")));'},
 unread:{inspiredBy:['tile','tag','clock'],behavior:'announce',shape:'cap',layout:'row',face:['raised'],slots:[['message','beacon'],['total','number']],html:'<span class="rp bu-cap bu-row bu-surface" role="status"><span class="bu-dot" aria-hidden="true"></span>Unread <b class="bu-number">3</b></span>'},
 next:{inspiredBy:['orb','tile'],behavior:'navigate',shape:'disc',layout:'center',face:['raised'],slots:[['direction','glyph']],html:'<a class="rp bu-disc bu-center bu-surface" href="Atlas.html" aria-label="Open Atlas"><span aria-hidden="true">→</span></a>'}
};
function expand(ids,trail=[]){return [...new Set(ids.flatMap(id=>{
 if(!Object.hasOwn(parts,id)||trail.includes(id))throw Error('Invalid path: '+[...trail,id].join(' > '));
 return [id,...expand(parts[id].children||[],[...trail,id])];
}))]}
function analyze(r){
 if(!r||!Array.isArray(r.face)||!Array.isArray(r.slots))throw Error("Expected face and slots arrays");
 const regions=new Set();
 for(const s of r.slots){
  if(!Array.isArray(s)||s.length<2||s.some(x=>typeof x!=="string"||!x.trim())||regions.has(s[0]))throw Error("Each slot needs a unique name and one or more part IDs");
  regions.add(s[0]);
  if(expand(s.slice(1)).some(id=>parts[id].axis==="behavior"))throw Error("Do not nest behaviors in slots");
 }
 for(const key of ["behavior","shape","layout"])if(r[key]!==null&&typeof r[key]!=="string")throw Error("Expected a part ID for "+key);
 for(const key of ['behavior','shape','layout'])if((r[key]!==null||key==='behavior')&&parts[r[key]]?.axis!==key)throw Error('Invalid '+key+': '+r[key]);
 const root=['base',r.behavior,r.shape,r.layout,...r.face].filter(Boolean);
 if(r.face.some(p=>typeof p!=="string"||parts[p]?.axis!=='material'))throw Error('Invalid face');
 if(r.face.length>1)throw Error('Use one root material');
 const flat=expand([...root,...r.slots.flatMap(s=>s.slice(1))]);
 return {...r,rootClasses:root.map(p=>parts[p].className).filter(Boolean),parts:flat};
}
function build(registry,css){
 const ids=registry.map(c=>c.id);
 if(new Set(ids).size!==ids.length||Object.keys(recipes).length!==ids.length)throw Error('Registry / recipe count mismatch');
 for(const [id,p] of Object.entries(parts)){expand([id]);p.usedBy=[];if(p.className&&!new RegExp('\\.'+p.className+'(?![\\w-])').test(css))throw Error('Unknown class '+p.className)}
 const index={};
 for(const c of registry){const r=recipes[c.id];if(!r)throw Error('No recipe for '+c.id);index[c.id]=analyze(r);for(const p of index[c.id].parts)parts[p].usedBy.push(c.id)}
 const remixes={};for(const [name,r] of Object.entries(examples)){
 const x=analyze(r);if(x.inspiredBy.some(id=>!ids.includes(id))||x.rootClasses.some(cls=>!x.html.match(/class="([^"]+)"/)[1].split(' ').includes(cls)))throw Error('Example mismatch: '+name);remixes[name]=x;
 }
 return {version:1,unit:'px',parameterRange:[0,1],parameters,parts,recipes:index,examples:remixes};
}
module.exports={build,analyze};
