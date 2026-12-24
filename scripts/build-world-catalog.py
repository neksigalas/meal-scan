import pyarrow.parquet as pq, json, re, unicodedata
from pathlib import Path
src=pq.read_table('worldwide/worldcuisines.parquet').to_pylist();base=json.loads(Path('taxonomy.json').read_text())
def norm(s):return ''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if c.isalnum())
existing=set()
for b in base:
 if b['key'].startswith('other_'):continue
 existing.update(norm(x) for x in (b['key'].replace('manual_','').replace('_',' '),b['alt']))
existing.update(norm(x) for x in ('Taco','Gyros','Souvlaki','Spanakopita','Tiropita','Bougatsa','Fasolada','Gemista','Dolma','Dolmades','Gigantes plaki','Eggplant papoutsaki','Imam bayildi','Greek moussaka','Pastitsio','Horiatiki','Fakes','Keftedes','Koulouri','Chicken with potatoes','Fasolakia','Soutzoukakia','Baklava','Chicken soup','Fried egg','Boiled egg','Baked feta','Loukoumades','Galaktoboureko'))
cat={'bread':'ψωμί','pastry':'αρτοσκεύασμα','rice':'ρύζι','dessert':'γλυκό','snack':'σνακ','meat':'κρέας','stew':'μαγειρευτό','noodle':'νουντλς','soup':'σούπα','cake':'κέικ','egg':'αυγό','vegetable':'λαχανικά','vegetables':'λαχανικά','beans':'όσπρια','pancake':'τηγανίτα','sweets':'γλυκό','side dish':'συνοδευτικό','dumpling':'ζύμη με γέμιση','fritter':'τηγανητό','fish':'ψάρι','salad':'σαλάτα','pasta':'ζυμαρικά','biscuit':'μπισκότο','seafood':'θαλασσινά','cookies':'μπισκότα','tofu':'τόφου','dim sum':'ντιμ σαμ','sandwich':'σάντουιτς','cheese':'τυρί','potato':'πατάτα','cutlet':'κοτολέτα','pudding':'πουτίγκα','skewer':'σουβλάκι','doughnut':'ντόνατ','roll':'ρολό','curry':'κάρυ','confectionery':'γλυκό','chicken':'κοτόπουλο','stir fry':'σοτέ','condiment':'καρύκευμα','porridge':'χυλός','casserole':'φαγητό φούρνου','dip':'ντιπ','dough':'ζύμη','pizza':'πίτσα','hot pot':'μαγειρευτό','fruit':'φρούτο','corn':'καλαμπόκι','sauce':'σάλτσα','beverages':'ρόφημα','cereal':'δημητριακά','wrap':'τυλιχτό','seaweed':'φύκια','spread':'άλειμμα','carrot':'καρότο','crepe':'κρέπα','soybeans':'σόγια','candy':'γλυκό','tortilla':'τορτίγια','flatbread':'πίτα','lamb':'αρνί','dairy':'γαλακτοκομικά','grain':'δημητριακά','sugar':'ζάχαρη','jelly':'ζελέ','nuts':'ξηροί καρποί','rice cake':'ρυζογκοφρέτα','canned food':'κονσέρβα','finger food':'σνακ','banana':'μπανάνα','spice':'μπαχαρικό','seed':'σπόρος','meatball':'κεφτές','stuffed food':'γεμιστό','omelette':'ομελέτα','butter':'βούτυρο','stock':'ζωμός','sweet paste':'γλυκό','sweetener':'γλυκαντικό','platter':'ποικιλία','lentil':'φακές','pie':'πίτα','gravy':'σάλτσα κρέατος','peas':'αρακάς','sausage':'λουκάνικο','mutton':'πρόβειο κρέας','caviar':'χαβιάρι','paste':'πάστα'}
foods=[]; skipped=[]
for row in src:
 en=row['Name'].strip();aliases=json.loads(row['Alias'] or '{}'); cats=json.loads(row['Coarse-grained categories'] or '[]');fine=json.loads(row['Fine-grained categories'] or '[]')
 if norm(en) in existing or norm(aliases.get('en-simple - Simple English','')) in existing:skipped.append(en);continue
 if not en or not cats:continue
 gr=aliases.get('el - Greek'); label=gr if gr else en+' · '+cat.get(cats[0],'φαγητό')
 # Preserve original international dish name alongside translated label if present.
 if gr and norm(gr)!=norm(en):label=gr+' ('+en+')'
 desc=row['Text Description'] or '';desc=' '.join(desc.split()[:32])
 full=(en+', '+', '.join(fine[:2] or cats[:2])+'. '+desc).strip()
 foods.append({'key':'world_'+str(row['food_id']),'name':label,'en':en,'kcal100':None,'portion':None,'group':cats[0],'prompt':full,'region':row['Region1'],'source':'WorldCuisines'})
 existing.add(norm(en))
print('world distinct',len(foods),'excluded redundant',len(skipped),'Greek aliases',sum(bool(re.search('[α-ωΑ-Ω]',x['name'].split(' · ')[0])) for x in foods), 'excluded',skipped[:100])
Path('worldwide/catalog.json').write_text(json.dumps(foods,ensure_ascii=False,separators=(',',':')))
# The input metadata is CC BY-SA 4.0; include a distinct data file and distribute it under the same license.
Path('dist/world-foods.js').write_text('// Adapted from WorldCuisines food-kb-v1.1, CC BY-SA 4.0.\n// https://huggingface.co/datasets/worldcuisines/food-kb-v1.1 — source names, dish categories, descriptions and aliases.\n// Changes: deduplicated against local catalog; shortened prompts; added Greek category labels; no images.\nexport const WORLD_FOODS='+json.dumps([{k:v for k,v in x.items() if k!='prompt'} for x in foods],ensure_ascii=False,separators=(',',':'))+';\n')
