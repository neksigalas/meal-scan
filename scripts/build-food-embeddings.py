import os,json,numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
opts=ort.SessionOptions(); opts.intra_op_num_threads=3; opts.inter_op_num_threads=1
t=Tokenizer.from_file('models/tokenizer.json')
t.enable_padding(length=64,pad_id=1,pad_token='</s>'); t.enable_truncation(max_length=64)
labels=json.load(open('taxonomy.json'))
text=ort.InferenceSession('models/text_model_uint8.onnx',opts,providers=['CPUExecutionProvider'])
prompts=[p for x in labels for p in (['this is a photo of '+x['label']+'.','a photograph of '+x.get('alt',x['label'])+'.'])]
embs=[]
for i in range(0,len(prompts),8):
 inp=np.array([e.ids for e in t.encode_batch(prompts[i:i+8])],np.int64)
 embs.extend(text.run(['pooler_output'],{'input_ids':inp})[0])
emb=np.array(embs,np.float32);emb/=np.linalg.norm(emb,axis=1,keepdims=True)
emb=emb.reshape(len(labels),2,-1).mean(axis=1);emb/=np.linalg.norm(emb,axis=1,keepdims=True)
# binary little-endian exactly reproducible, public text-only embeddings never include user data.
emb.astype('<f4').tofile('dist/food-embeddings.bin')
json.dump([x['key'] for x in labels],open('dist/food-embedding-keys.json','w'),separators=(',',':'))
print('embeddings',emb.shape,flush=True)
