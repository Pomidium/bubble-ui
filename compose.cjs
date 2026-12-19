// Offline discovery and recipe validation. Only reads data, never runs a recipe's code.
const graph=require('./parts.json'),{analyze}=require('./parts.cjs');
const [command,...args]=process.argv.slice(2);
function run(){
 if(command==='find'&&args.length){
  for(const p of args)if(!Object.hasOwn(graph.parts,p))throw Error('Unknown part: '+p);
  return Object.keys(graph.recipes).filter(id=>args.every(p=>graph.parts[p].usedBy.includes(id)));
 }
 if(command==='show'&&args.length===1){
  const id=args[0];for(const collection of [graph.recipes,graph.examples,graph.parts])if(Object.hasOwn(collection,id))return collection[id];
  throw Error('Unknown ID: '+id);
 }
 if(command==='check'&&args.length===1)return analyze(JSON.parse(require('node:fs').readFileSync(args[0],'utf8')));
 throw Error('node compose.cjs find PART [PART...] | show ID | check RECIPE.json');
}
try{console.log(JSON.stringify(run(),null,2))}catch(error){console.error(error.message);process.exitCode=1}
