import json,numpy as np,onnxruntime as ort
from tokenizers import Tokenizer
from pathlib import Path
w=json.loads(Path('worldwide/catalog.json').read_text())
keys=json.loads(Path('dist/world-embedding-keys.json').read_text());data=Path('dist/world-embeddings.bin').read_bytes();scales=np.frombuffer(data,dtype='<f4',count=len(keys)).copy();emb=np.frombuffer(data,dtype='i1',offset=len(keys)*4).reshape(len(keys),768).copy()
prompts={
'Burrito':['a Mexican burrito filled with beef rice beans and vegetables wrapped in a flour tortilla','a Mexican rolled flour tortilla wrap sandwich with meat filling cut open'],
'Jiaozi':['Chinese boiled jiaozi dumplings with pleated white dough skins','Chinese potstickers and dumplings filled with meat and vegetables'],
'Rawon':['Indonesian rawon dark black beef soup with rice','black broth beef soup Indonesian cuisine'],
'Injera':['Ethiopian injera spongy pancake flatbread covered with small portions of colorful stews','Ethiopian food platter injera with lentils vegetables and meat'],
'Jollof rice':['West African jollof rice seasoned reddish orange rice cooked with tomatoes','African spicy tomato rice with vegetables on a plate'],
'Biryani':['Indian rice biryani with long yellow white and brown basmati rice and meat','South Asian biryani spiced rice served with chicken or lamb'],
'Dosa':['Indian dosa a large thin crispy golden crepe folded into a roll with small bowls of chutney and sambar','South Indian rolled savory rice pancake called masala dosa'],
'Shakshouka':['shakshuka eggs poached in a pan of reddish tomato sauce green herbs and peppers','fried or poached eggs cooked in North African tomato sauce served in a skillet'],
'Feijoada':['Brazilian feijoada black bean and pork stew served with rice','Portuguese feijoada hearty bean stew with pork sausage meat and vegetables'],
'Wonton noodles':['Chinese wonton noodle soup bowl of egg noodles dumplings and leafy green vegetables','Cantonese wonton dumpling and noodle soup'],
'Chicken tikka masala':['Indian chicken tikka masala pieces of chicken in a bright creamy orange red curry sauce','chicken tikka curry bowl served with rice or naan'],
'Gimbap':['Korean gimbap seaweed rice rolls sliced with vegetables inside','Korean seaweed sushi-style rice rolls'],
'Ramen':['Japanese ramen noodle soup bowl with broth noodles egg pork and vegetables','Japanese ramen noodle soup'],
'Tteokbokki':['Korean tteokbokki cylindrical chewy rice cakes in spicy red pepper sauce','Korean spicy red rice cake stew'],
'Samosa':['Indian samosa triangular crisp fried pastry with savory filling','South Asian fried triangular savory filled pastry'],
'Chilaquiles':['Mexican chilaquiles tortilla chips in red or green salsa with crema cheese and egg','Mexican tortilla chips covered with salsa and toppings'],
'Tajine':['Moroccan tagine slow cooked meat and vegetable stew with spices','Moroccan cooked meat and vegetables in a clay pot'],
'Poutine':['Canadian poutine french fries topped with gravy and white cheese curds','fries with brown gravy and cheese'],
'Pad see ew':['Thai pad see ew stir fried wide flat rice noodles with egg and green vegetables','Thai soy sauce fried flat rice noodles'],
'Gulab jamun':['Indian gulab jamun small round dark fried syrup soaked dessert balls','South Asian dough balls in sweet syrup'],
'Pav bhaji':['Indian pav bhaji spiced mashed vegetable curry with buttered bread rolls','Indian thick mashed vegetable curry and bread buns'],
'Phở':['Vietnamese pho rice noodle soup with sliced beef herbs broth','Vietnamese beef noodle soup'],
'Lahmacun':['Turkish lahmacun thin flatbread covered in minced meat and tomato','Turkish thin meat topped pizza flatbread'],
'Adobo':['Filipino chicken or pork adobo meat simmered in vinegar and soy sauce','Filipino braised chicken or pork in brown sauce'],
'Peking duck':['Chinese roasted Peking duck crispy reddish brown sliced duck meat','roasted Chinese duck with crispy skin'],
'Koshary':['Egyptian koshari mixed rice lentils pasta chickpeas tomato sauce and fried onions','Egyptian mixed lentils pasta and rice dish'],
'Maqluba':['Middle Eastern maqluba upside down rice casserole with vegetables and meat','Arab spiced layered rice and meat dish'],
'Harira':['Moroccan harira tomato based soup with chickpeas lentils and meat','North African tomato chickpea lentil soup'],
'Couscous':['North African couscous grain semolina with vegetables and meat','cooked fluffy couscous with vegetables']
}
selected=[(x,prompts[x['en']]) for x in w if x['en'] in prompts]
o=ort.SessionOptions();o.intra_op_num_threads=3;o.inter_op_num_threads=1
t=Tokenizer.from_file('models/tokenizer.json');t.enable_padding(length=64,pad_id=1,pad_token='</s>');t.enable_truncation(max_length=64)
s=ort.InferenceSession('models/text_model_uint8.onnx',o,providers=['CPUExecutionProvider'])
for x,p in selected:
 ids=np.array([v.ids for v in t.encode_batch(['this is a photo of '+v+'.' for v in p])],np.int64)
 vv=s.run(['pooler_output'],{'input_ids':ids})[0];vv/=np.linalg.norm(vv,axis=1,keepdims=True)
 e=vv.mean(axis=0);e/=np.linalg.norm(e);i=keys.index(x['key']);scale=np.max(np.abs(e))/127;scales[i]=scale;emb[i]=np.rint(e/scale).clip(-127,127).astype(np.int8)
 print(x['en'],flush=True)
Path('dist/world-embeddings.bin').write_bytes(scales.astype('<f4').tobytes()+emb.tobytes());print('refined',len(selected))
