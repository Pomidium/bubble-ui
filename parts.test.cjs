const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const catalog=require('./components.json'),graph=require('./parts.json'),{analyze,build}=require('./parts.cjs');
const read=name=>fs.readFileSync(__dirname+'/'+name,'utf8');
assert.deepEqual(build(catalog,read('bubble.css')),graph);
for(const c of catalog){
 assert.equal(c.recipe,'parts.json#/recipes/'+c.id);
 const recipe=graph.recipes[c.id];
 assert.deepEqual(analyze(recipe),recipe);
 for(const [p,data] of Object.entries(graph.parts))assert.equal(data.usedBy.includes(c.id),recipe.parts.includes(p));
}
for(const page of ['Bubble','Atlas']){
 const html=read(page+'.html');
 const scripts=[...html.matchAll(/<script src="([\w.-]+)\?/g)].map(m=>m[1]);
 const bundle=scripts.slice(0,scripts.indexOf('design.js')+1).map(read).join('\n');
 const actual=vm.runInNewContext(bundle+'\nJSON.stringify([components,partsGraph])');
 assert.deepEqual(JSON.parse(actual),[catalog,graph]);
 const js=read(page==='Bubble'?'studio.js':'atlas.js');
 assert.match(js,/parts.json ---.*JSON.stringify\(partsGraph\)/);
}
assert.deepEqual(graph.parts.handle.usedBy,['switch','range']);
assert.deepEqual(graph.parts.binary.usedBy,['switch','fold']);
const r=graph.examples.mute;
for(const bad of [{behavior:'disc'},{shape:'missing'},{slots:[['label','command']]},{slots:[['inner','latch']]},{face:['glass','raised']},{slots:[['empty']]},{slots:[['key','nonexistent']]},{slots:[['x','label'],['x','glyph']]}])assert.throws(()=>analyze({...r,...bad}));
assert.deepEqual(analyze({behavior:'navigate',shape:'disc',layout:'center',face:['raised'],slots:[['direction','glyph']]}).rootClasses,['rp','bu-disc','bu-center','bu-surface']);
console.log(`${catalog.length} recipes, ${Object.keys(graph.parts).length} parts, ${new Set(Object.values(graph.parts).map(p=>p.axis)).size} axes, ${Object.keys(graph.examples).length} remixes, both exports OK`);
