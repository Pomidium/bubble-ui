// Optional: after editing source files, run node refresh.cjs to rebuild offline exports.
const fs=require('node:fs');process.chdir(__dirname);
const read=name=>fs.readFileSync(name,'utf8');
const registry=require('node:vm').runInNewContext(read('components.js')+'\n'+read('relations.js')+'\n'+read('layout.js')+'\ncomponents');
fs.writeFileSync('components.json',JSON.stringify(registry,null,2));
fs.writeFileSync('design.js',`const jsxText=${JSON.stringify(read('Bubble.jsx'))},designText=${JSON.stringify(read('DESIGN.md'))},cssText=${JSON.stringify(read('bubble.css'))};\n`);
