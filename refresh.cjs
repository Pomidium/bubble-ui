// Optional: after editing source files, run node refresh.cjs to rebuild offline exports.
const fs=require('node:fs');process.chdir(__dirname);
const read=name=>fs.readFileSync(name,'utf8');
const registry=require('node:vm').runInNewContext(read('components.js')+'\n'+read('relations.js')+'\n'+read('layout.js')+'\ncomponents');
const vocabulary=require("./parts.cjs").build(registry,read("bubble.css"));
fs.writeFileSync("parts.json",JSON.stringify(vocabulary,null,2)+"\n");
for(const c of registry)c.recipe="parts.json#/recipes/"+c.id;
fs.writeFileSync('components.json',JSON.stringify(registry,null,2));
fs.writeFileSync('design.js',`const partsGraph=${JSON.stringify(vocabulary)};\nfor(const c of components)c.recipe="parts.json#/recipes/"+c.id;\nconst jsxText=${JSON.stringify(read('Bubble.jsx'))},designText=${JSON.stringify(read('DESIGN.md'))},cssText=${JSON.stringify(read('bubble.css'))};\n`);
// Change asset URLs only when the corresponding file changes, including offline exports.
const fingerprint=file=>require('node:crypto').createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,10);
for(const file of ['Bubble.html','Atlas.html']){
 const text=read(file).replace(/(<(?:script src|link rel="stylesheet" href)=")([\w.-]+\.(?:js|css))(?:\?v=\w+)?"/g,(_,prefix,asset)=>`${prefix}${asset}?v=${fingerprint(asset)}"`);
 fs.writeFileSync(file,text);
}
const pages=['Bubble.html','Atlas.html'];
const clean=pages.map(name=>read(name).replace(/((?:Bubble|Atlas)\.html)\?v=\w+/g,'$1'));
const version=require('node:crypto').createHash('sha256').update(clean.join('')).digest('hex').slice(0,10);
pages.forEach((name,i)=>fs.writeFileSync(name,clean[i].replace(/href="((?:Bubble|Atlas)\.html)/g,`href="$1?v=${version}`)));
fs.writeFileSync('index.html',read('index.html').replace(/Bubble\.html\?v=\w+/g,`Bubble.html?v=${version}`));
