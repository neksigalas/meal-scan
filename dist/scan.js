import {foodByKey} from './foods.js?v=7';
import {tr} from './i18n.js?v=7';
const RUNTIME='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/';
// SigLIP vision q8; text embeddings were computed from fixed public food descriptions only.
// No photograph or information about a user is sent to any endpoint.
const MODEL='https://huggingface.co/Xenova/siglip-base-patch16-224/resolve/4649052661e53c7000355844105f8a1792088239/onnx/vision_model_uint8.onnx';
const DIM=768;
let loading=null,session=null,features=null,scriptPending=null;
function scriptLoad(){if(globalThis.ort)return Promise.resolve();if(!scriptPending)scriptPending=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=RUNTIME+'ort.min.js';script.async=true;script.onload=resolve;script.onerror=()=>{scriptPending=null;script.remove();reject(new Error(tr('Δεν φορτώθηκε η βιβλιοθήκη αναγνώρισης.','Recognition library could not load.')));};document.head.append(script);});return scriptPending;}
async function loadFeatures(){if(features)return features;const [k,v]=await Promise.all([fetch(new URL('./world-embedding-keys.json?v=7',import.meta.url)),fetch(new URL('./world-embeddings.bin?v=7',import.meta.url))]);if(!k.ok||!v.ok)throw new Error('Recognition catalog unavailable');const keys=await k.json(),buf=await v.arrayBuffer();if(!Array.isArray(keys)||buf.byteLength!==keys.length*(DIM+4)||keys.some(x=>typeof x!=='string'))throw new Error('Incompatible recognition catalog');const scales=new Float32Array(buf,0,keys.length),data=new Int8Array(buf,4*keys.length);if(!scales.every(n=>Number.isFinite(n)&&n>0))throw new Error('Invalid recognition catalog');features={keys,data,scales};return features;}
async function initialize(){if(session)return session;if(!loading){loading=(async()=>{await scriptLoad();const ort=globalThis.ort;if(!ort)throw new Error('Recognition runtime unavailable');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=RUNTIME;session=await ort.InferenceSession.create(MODEL,{executionProviders:['wasm'],graphOptimizationLevel:'all'});if(!session.outputNames.includes('pooler_output')){session=null;throw new Error('Incompatible vision model');}return session;})();}try{return await loading;}catch(err){loading=null;throw err;}}
function imageFrom(src){return new Promise((r,j)=>{const img=new Image();img.onload=()=>r(img);img.onerror=()=>j(new Error(tr('Δεν ανοίγει η φωτογραφία.','The photo could not be opened.')));img.src=src;});}
export async function thumbnail(file){if(!file||!file.type.startsWith('image/'))throw new Error(tr('Επίλεξε εικόνα.','Choose an image.'));const url=URL.createObjectURL(file);try{const img=await imageFrom(url);const scale=Math.min(1,768/Math.max(img.naturalWidth,img.naturalHeight));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',.9);}finally{URL.revokeObjectURL(url);}}
function preprocessImage(img,scale=1){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=224;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,224,224);ctx.imageSmoothingQuality='high';
 const w=img.naturalWidth,h=img.naturalHeight,side=Math.min(w,h)*scale;
 if(scale===1)ctx.drawImage(img,0,0,224,224);
 else ctx.drawImage(img,(w-side)/2,(h-side)/2,side,side,0,0,224,224);
 const px=ctx.getImageData(0,0,224,224).data,n=224*224,out=new Float32Array(3*n);
 for(let c=0;c<3;c++)for(let i=0;i<n;i++)out[c*n+i]=px[i*4+c]/127.5-1;return out;
}
export function similarities(vision,keys,data){
 if(vision.length!==DIM||data.length!==keys.length*DIM||!vision.every(Number.isFinite))return [];
 const norm=Math.hypot(...vision);if(norm<1e-8||!Number.isFinite(norm))return [];
 return keys.map((key,i)=>{let dot=0;for(let j=0;j<DIM;j++)dot+=vision[j]*data[i*DIM+j];return {key,score:dot/norm};});
}
export function quantizedSimilarities(vision,keys,data,scales){
 if(vision.length!==DIM||data.length!==keys.length*DIM||scales.length!==keys.length||!vision.every(Number.isFinite))return [];
 const norm=Math.hypot(...vision);if(norm<1e-8||!Number.isFinite(norm))return [];
 return keys.map((key,i)=>{let dot=0;for(let j=0;j<DIM;j++)dot+=vision[j]*data[i*DIM+j];return {key,score:dot*scales[i]/norm};});
}
// Cosine similarities are ranking signals, NOT calibrated probabilities.
// Refuse unsupported / nonfood / near-uniform results; require user confirmation.
// Thresholds chosen conservatively on diverse local QA photographs, not universal accuracy guarantees.
export function rankFoodScores(scores){
 const ranked=(Array.isArray(scores)?scores:[]).filter(x=>typeof x.key==='string'&&Number.isFinite(x.score)&&x.score>=-1&&x.score<=1).sort((a,b)=>b.score-a.score);
 const foods=ranked.filter(x=>!x.key.startsWith('other_')&&foodByKey(x.key));
 const top=foods[0],negative=ranked.find(x=>x.key.startsWith('other_')),runner=foods[1];
 if(!top||top.score<.065||negative&&negative.score>=top.score-.009)return {candidates:[],status:'unknown'};
 // Keep all closely competing dishes useful for user confirmation. Avoid unrelated distant guesses.
 const candidates=foods.filter(x=>x.score>=.055&&x.score>=top.score-.028).slice(0,4).map(x=>({food:foodByKey(x.key),score:x.score}));
 return {candidates,status:top.score>=.08&&(!runner||top.score-runner.score>=.017)?'possible':'ambiguous'};
}
export function rankWorldwideScores(scores){
 // Keep the reliable everyday catalog as the first tier. The second tier searches more than two thousand regional dishes,
 // using cosine scores (not softmax probabilities). Larger candidate pools need stronger absolute evidence.
 const core=rankFoodScores(scores.filter(x=>!String(x.key).startsWith('world_')));
 const negative=Math.max(-1,...scores.filter(x=>String(x.key).startsWith('other_')&&Number.isFinite(x.score)).map(x=>x.score));
 const extra=scores.filter(x=>String(x.key).startsWith('world_')&&Number.isFinite(x.score)&&x.score>=.085&&x.score>=negative+.014&&foodByKey(x.key)).sort((a,b)=>b.score-a.score);
 const first=extra[0],primary=core.candidates[0];
 if(!first||primary&&first.score<primary.score-.023)return core;
 const regional=extra.filter(x=>x.score>=first.score-.020).slice(0,3).map(x=>({food:foodByKey(x.key),score:x.score}));
 if(!primary){
  if(first.score<.095)return core;
  return {candidates:regional,status:'ambiguous'};
 }
 const chosen=first.score>primary.score+.018?[...regional,...core.candidates]:[...core.candidates,...regional];
 // Do not bury reasonable familiar-food options beneath many near-duplicate regional alternatives.
 return {candidates:chosen.slice(0,6),status:'ambiguous'};
}
export function combineCloseupResults(full, closeups){
 // A clear full-image match is retained exactly. For uncertain framing, only recover
 // from a closeup if the top food matches in both crops, or a single crop has a
 // particularly strong, separated match. This preserves rejection rather than
 // converting every unrelated scene into food.
 if(full.status!=='unknown')return full;
 const reliable=closeups.filter(x=>x.status==='possible'&&x.candidates[0]?.score>=.09);
 if(reliable.length===2&&reliable[0].candidates[0].food.key===reliable[1].candidates[0].food.key)
  return {...reliable.sort((a,b)=>b.candidates[0].score-a.candidates[0].score)[0],status:'ambiguous'};
 const strong=reliable.find(x=>x.candidates[0].score>=.115);
 if(strong)return {...strong,status:'ambiguous'};
 return full;
}
export async function recognize(src){
 if(typeof src!=='string'||!src.startsWith('data:image/'))throw new Error('Expected local photo');
 const [s,img,{keys,data,scales}]=await Promise.all([initialize(),imageFrom(src),loadFeatures()]);
 async function classify(scale){const tensor=preprocessImage(img,scale);
  const result=await s.run({[s.inputNames[0]]:new globalThis.ort.Tensor('float32',tensor,[1,3,224,224])},['pooler_output']);
  return rankWorldwideScores(quantizedSimilarities(Array.from(result.pooler_output.data),keys,data,scales));
 }
 const full=await classify(1);
 if(full.status!=='unknown')return full;
 // Only on uncertain full photos: retry centrally framed views locally.
 const closeups=[await classify(.99),await classify(.75)];
 return combineCloseupResults(full,closeups);
}
