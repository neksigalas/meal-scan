import json,numpy as np,onnxruntime as ort,os,time
from tokenizers import Tokenizer
from pathlib import Path
basekeys=json.loads(Path('dist/food-embedding-keys.json').read_text());base=np.fromfile('dist/food-embeddings.bin',dtype='<f4').reshape(len(basekeys),768)
world=json.loads(Path('worldwide/catalog.json').read_text())
o=ort.SessionOptions();o.intra_op_num_threads=4;o.inter_op_num_threads=1
t=Tokenizer.from_file('models/tokenizer.json');t.enable_padding(length=64,pad_id=1,pad_token='</s>');t.enable_truncation(max_length=64)
s=ort.InferenceSession('models/text_model_uint8.onnx',o,providers=['CPUExecutionProvider'])
emb=[];st=time.monotonic()
for i in range(0,len(world),32):
 prompts=[p for x in world[i:i+32] for p in ('this is a photo of '+x['en']+'.','a photograph of '+x['prompt']+'.')]
 ids=np.array([v.ids for v in t.encode_batch(prompts)],np.int64)
 emb.extend(s.run(['pooler_output'],{'input_ids':ids})[0])
 if i%256==0:print('encoded',i,len(world),'seconds',round(time.monotonic()-st),flush=True)
worldemb=np.array(emb,np.float32);worldemb/=np.linalg.norm(worldemb,axis=1,keepdims=True);worldemb=worldemb.reshape(len(world),2,768).mean(axis=1);worldemb/=np.linalg.norm(worldemb,axis=1,keepdims=True)
# Compact int8 normalized embeddings; per-row scales preserve cosine values without probability dilution.
a=np.concatenate([base,worldemb]);scales=np.max(np.abs(a),axis=1)/127
q=np.rint(a/scales[:,None]).clip(-127,127).astype(np.int8)
Path('dist/world-embeddings.bin').write_bytes(scales.astype('<f4').tobytes()+q.tobytes())
Path('dist/world-embedding-keys.json').write_text(json.dumps(basekeys+[x['key'] for x in world],separators=(',',':')))
print('total',a.shape,'bytes',Path('dist/world-embeddings.bin').stat().st_size,flush=True)
