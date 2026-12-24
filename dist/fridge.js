import {FRIDGE_IDEAS} from './foods.js?v=7';
// Only unambiguous supported COCO food/object labels are mapped to our ingredient catalog.
const labels={apple:'manual_apple',banana:'manual_banana',orange:'manual_orange',carrot:'manual_carrot',broccoli:'manual_broccoli'};
export function detectedIngredients(outputs,threshold=.55){
 const best=new Map();
 for(const r of Array.isArray(outputs)?outputs:[]){
  const key=labels[String(r.label||'').toLowerCase()];
  if(key&&Number.isFinite(r.score)&&r.score>=threshold&&r.score<=1){
   best.set(key,Math.max(best.get(key)||0,r.score));
  }
 }
 return [...best].map(([key,score])=>({key,score})).sort((a,b)=>b.score-a.score);
}
export const FRIDGE_INGREDIENTS=[...new Map(FRIDGE_IDEAS.flatMap(f=>f.ingredients.map(p=>[p.food.key,p.food]))).values()];
export function rankFridgeIdeas(selected,mode='all',browse=false){
 const set=selected instanceof Set?selected:new Set(selected);
 return FRIDGE_IDEAS.filter(f=>mode==='all'||mode===f.category).map(f=>{
  const matched=f.ingredients.filter(p=>set.has(p.food.key));
  const missing=f.ingredients.filter(p=>!set.has(p.food.key));
  return {food:f,matched,missing,complete:missing.length===0,ratio:matched.length/f.ingredients.length};
 }).filter(x=>browse||x.matched.length>0).sort((a,b)=>browse?0:Number(b.complete)-Number(a.complete)||b.ratio-a.ratio||b.matched.length-a.matched.length);
}
const LIB='https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1';
const REPO='Xenova/yolos-tiny',REV='e2f9c7673f0fa61849efe2b56a0d7774779ebb9d';
let pending=null,instance=null;
async function getDetector(){
 if(instance)return instance;
 if(!pending)pending=(async()=>{
   const {pipeline,env}=await import(LIB);
   env.allowLocalModels=false;env.useBrowserCache=true;
   if(env.backends?.onnx?.wasm){env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;}
   instance=await pipeline('object-detection',REPO,{revision:REV,device:'wasm',dtype:'q8'});
   return instance;
 })();
 try{return await pending;}catch(e){pending=null;throw e;}
}
export async function scanFridge(photoDataURL){
 if(typeof photoDataURL!=='string'||!photoDataURL.startsWith('data:image/'))throw new Error('Invalid local image');
 const detector=await getDetector();
 // A local data URL is decoded in the browser; it is not sent to any endpoint.
 const output=await detector(photoDataURL,{threshold:.55});
 return detectedIngredients(output);
}
