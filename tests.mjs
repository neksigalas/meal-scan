import test from 'node:test';import assert from 'node:assert/strict';import {estimatedBudget,bmi,localDate,shiftDate,totals,estimateKcal,validMeal,applyWeight,saveEntry} from './dist/core.js';import {MODEL_FOODS,FOOD_LIST,foodByName} from './dist/foods.js';
test('reference and illustrative automatic calculation',()=>{assert.equal(estimatedBudget(null,174),2000);assert.equal(estimatedBudget(105,174),2250);assert.equal(estimatedBudget(95,174),2100);assert.equal(estimatedBudget(30,100),2000);assert.equal(bmi(100,200),25);});
test('weight update and override',()=>{const p={weight:105,height:174,budget:2250,reference:2250,manualBudget:false,weights:[]};let q=applyWeight(p,95,'2026-12-24');assert.equal(q.weight,95);assert.equal(q.budget,2100);assert.equal(q.weights.length,1);q=applyWeight({...q,budget:1900,manualBudget:true},90,'2026-12-25');assert.equal(q.budget,1900);assert.equal(q.reference,2050);assert.equal(q.weights.length,2);});
test('meal total, day isolation, edit, zero and exceed',()=>{const date='2026-12-24',m=[{id:'a',date,kcal:250,created:1},{id:'b',date:'2026-12-23',kcal:700,created:1}];assert.deepEqual(totals(m,date,1500),{consumed:250,remaining:1250,progress:1/6});const edited=saveEntry(m,{id:'a',date,kcal:1700,created:1});assert.equal(edited.length,2);assert.equal(totals(edited,date,1500).remaining,-200);assert.equal(totals(edited,date,1500).progress,1);});
test('date and food arithmetic',()=>{assert.equal(shiftDate('2026-12-31',1),'2027-01-01');assert.equal(shiftDate('2028-03-01',-1),'2028-02-29');assert.equal(localDate(new Date(2026,11,24,23,59)),'2026-12-24');assert.equal(estimateKcal(250,110),275);assert(validMeal('Τοστ',250,100));assert(!validMeal('Τοστ',NaN,100));assert.equal(MODEL_FOODS.length,101);assert.equal(new Set(MODEL_FOODS.map(f=>f.key)).size,101);assert.deepEqual(MODEL_FOODS.map(f=>f.key),MODEL_FOODS.map(f=>f.key).sort());assert(FOOD_LIST.length>101);assert.equal(foodByName('ΤΟΣΤ ΜΕ ΤΥΡΙ').kcal100,310);});
import {localizedFoodName,localizedMealName,foodByKey} from './dist/foods.js';
import {setLanguage,getLanguage,locale,tr,translateNumber,STATIC} from './dist/i18n.js';
test('English food catalog and custom entries',()=>{for(const f of FOOD_LIST){const en=localizedFoodName(f,'en');assert(en);assert(!/[\u0370-\u03ff]/.test(en));assert(!en.startsWith('Manual '));assert.equal(foodByName(en)?.key,f.key);assert.equal(localizedFoodName(f,'el'),f.name);}assert.equal(localizedMealName({name:'Πίτσα',foodKey:'pizza'},'en'),'Pizza');assert.equal(localizedMealName({name:'Πίτσα'},'en'),'Pizza');assert.equal(localizedMealName({name:'Σπιτικό φαγητό',foodKey:null},'en'),'Σπιτικό φαγητό');assert.equal(localizedMealName({name:'My special lunch',foodKey:null},'el'),'My special lunch');assert.equal(foodByKey('pizza').name,'Πίτσα');});
test('language and locale formatting',()=>{setLanguage('en');assert.equal(getLanguage(),'en');assert.equal(locale(),'en-GB');assert.equal(tr('Σήμερα','Today'),'Today');assert.equal(translateNumber(2000.5),'2,000.5');setLanguage('el');assert.equal(locale(),'el-GR');assert.equal(tr('Σήμερα','Today'),'Σήμερα');assert.equal(translateNumber(2000.5),'2.000,5');assert.equal(STATIC['Πηγές και ιδιωτικότητα'],'Sources and privacy');});
import {FRIDGE_IDEAS} from './dist/foods.js';
test('fridge portion and energy arithmetic, variety and catalog localization',()=>{assert.equal(FRIDGE_IDEAS.length,23);assert.equal(new Set(FRIDGE_IDEAS.map(x=>x.key)).size,23);assert(FRIDGE_IDEAS.some(x=>x.category==='snack'));assert(FRIDGE_IDEAS.some(x=>x.category==='meal'));for(const item of FRIDGE_IDEAS){assert.equal(item.portion,item.ingredients.reduce((s,p)=>s+p.grams,0));assert.equal(item.kcal,Math.round(item.ingredients.reduce((s,p)=>s+p.food.kcal100*p.grams/100,0)));assert.equal(estimateKcal(item.kcal100,item.portion),item.kcal);assert.equal(foodByName(localizedFoodName(item,'en')).key,item.key);assert.equal(foodByName(localizedFoodName(item,'el')).key,item.key);}const sample=FRIDGE_IDEAS.find(x=>x.key==='fridge_yogurt_banana');assert.equal(sample.portion,210);assert.equal(sample.kcal,196);assert.equal(localizedMealName({name:sample.name,foodKey:sample.key},'en'),'Yogurt with banana');});
import {FRIDGE_INGREDIENTS,rankFridgeIdeas,detectedIngredients} from './dist/fridge.js';
test('ingredient matching puts complete recipes first and never fabricates ingredients',()=>{const selected=new Set(['manual_yogurt','manual_banana']);const matches=rankFridgeIdeas(selected);assert(matches[0].complete);assert.equal(matches[0].food.key,'fridge_yogurt_banana');assert(matches.every(x=>x.matched.length>0));assert(matches.every(x=>x.missing.every(p=>!selected.has(p.food.key))));assert(rankFridgeIdeas(selected,'meal').every(x=>x.food.category==='meal'));assert.equal(rankFridgeIdeas(new Set()).length,0);assert.equal(rankFridgeIdeas(new Set(),'all',true).length,23);assert(FRIDGE_INGREDIENTS.some(f=>f.key==='manual_broccoli'));});
test('only actual supported detections pass confidence threshold, deduplicated',()=>{assert.deepEqual(detectedIngredients([{label:'apple',score:.8},{label:'apple',score:.9},{label:'banana',score:.2},{label:'person',score:.99},{label:'carrot',score:.76},{label:'orange',score:NaN}]),[{key:'manual_apple',score:.9},{key:'manual_carrot',score:.76}]);assert.deepEqual(detectedIngredients(null),[]);});

test('at least three complete fridge ideas for full-fridge supported produce detections',()=>{const selected=new Set(['manual_apple','manual_banana','manual_orange','manual_carrot','manual_broccoli']);const matches=rankFridgeIdeas(selected);const complete=matches.filter(x=>x.complete);assert(complete.length>=3);assert(complete.every(x=>x.missing.length===0));assert.equal(complete.slice(0,3).length,3);assert(matches.slice(0,3).every(x=>x.complete));});
import {rankFoodScores,similarities} from './dist/scan.js';
test('photo analysis refuses near-uniform, invalid or nonfood scores',()=>{assert.equal(rankFoodScores([{key:'garlic_bread',score:.01},{key:'pizza',score:.01}]).status,'unknown');assert.deepEqual(rankFoodScores([{key:'garlic_bread',score:.01}]).candidates,[]);assert.equal(rankFoodScores([{key:'pizza',score:.07},{key:'other_panel',score:.11}]).status,'unknown');assert.equal(rankFoodScores([{key:'pizza',score:NaN}]).status,'unknown');assert.deepEqual(similarities([1],['pizza'],[1]),[]);});
test('photo analysis presents close competing dishes without pretending probabilities',()=>{let a=rankFoodScores([{key:'manual_gyros',score:.083},{key:'manual_wrap',score:.081},{key:'garlic_bread',score:.009},{key:'other_person',score:.025}]);assert.equal(a.status,'ambiguous');assert.deepEqual(a.candidates.map(c=>c.food.key),['manual_gyros','manual_wrap']);assert(!('prob' in a.candidates[0]));a=rankFoodScores([{key:'pizza',score:.093},{key:'other_nonfood',score:.03},{key:'lasagna',score:.05}]);assert.equal(a.status,'possible');assert.equal(a.candidates[0].food.key,'pizza');});
import {combineCloseupResults} from './dist/scan.js';
test('close-up recovery requires a strong local match and never overrides a known full photo',()=>{
 const full={status:'unknown',candidates:[]};
 const weak={status:'possible',candidates:[{food:{key:'pizza'},score:.095}]};
 assert.equal(combineCloseupResults(full,[weak]).status,'unknown');
 assert.equal(combineCloseupResults(full,[weak,weak]).status,'ambiguous');
 assert.equal(combineCloseupResults(full,[{status:'possible',candidates:[{food:{key:'manual_gemista'},score:.13}]}]).candidates[0].food.key,'manual_gemista');
 assert.equal(combineCloseupResults(weak,[{status:'unknown',candidates:[]}]),weak);
});
import {WORLD_FOODS} from './dist/world-foods.js';
import {USDA_REFERENCE} from './dist/usda-reference.js';
import {rankWorldwideScores,quantizedSimilarities} from './dist/scan.js';
test('worldwide entries are real distinct catalog keys, bilingual contextual names, no invented calories',()=>{
 assert.equal(WORLD_FOODS.length,2360);assert.equal(new Set(WORLD_FOODS.map(f=>f.key)).size,WORLD_FOODS.length);assert.equal(new Set(WORLD_FOODS.map(f=>f.en.toLowerCase())).size,WORLD_FOODS.length);
 assert.equal(USDA_REFERENCE.length,5342);assert.equal(new Set(WORLD_FOODS.map(f=>f.region)).size,20);
 for(const f of WORLD_FOODS){assert(f.en&&f.name);if(Number.isFinite(f.kcal100))assert(USDA_REFERENCE.some(r=>r.fdcId===f.fdcId&&r.kcal100===f.kcal100));else assert.equal(f.kcal100,null);}
});
test('quantized cosine retrieval rejects negatives and retains high-quality known candidates',()=>{
 const v=new Float32Array(768);v[0]=1;const data=new Int8Array(768);data[0]=100;
 assert(Math.abs(quantizedSimilarities(v,['pizza'],data,[.01])[0].score-1)<1e-6);
 assert.equal(quantizedSimilarities([1],['pizza'],data,[.01]).length,0);
 const extra=WORLD_FOODS.find(f=>f.en==='Chicken tikka masala');assert(extra);
 assert.equal(rankWorldwideScores([{key:extra.key,score:.08},{key:'other_food',score:.01}]).status,'unknown');
 assert.equal(rankWorldwideScores([{key:extra.key,score:.1},{key:'other_panel',score:.12}]).status,'unknown');
 const r=rankWorldwideScores([{key:extra.key,score:.12},{key:'manual_chicken',score:.085},{key:'other_food',score:.03}]);
 assert.equal(r.status,'ambiguous');assert.equal(r.candidates[0].food.key,extra.key);
 assert(r.candidates.some(x=>x.food.key==='manual_chicken'));assert(!('prob' in r.candidates[0]));
});
