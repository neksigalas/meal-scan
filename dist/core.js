export const DEFAULT_BUDGET=2000;
export const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export function validBody(w,h){return Number.isFinite(w)&&Number.isFinite(h)&&w>=30&&w<=350&&h>=100&&h<=250;}
export function bmi(w,h){return validBody(w,h)?w/((h/100)**2):null;}
export function estimatedBudget(w,h){
 if(!validBody(w,h)||w<45||w>180||h<145||h>210)return DEFAULT_BUDGET;
 const b=bmi(w,h);if(b<17||b>50)return DEFAULT_BUDGET;
 // Simplified Mifflin–St Jeor midpoint for an illustrative adult (40y, low activity), not a prescription.
 const estimate=(10*w+6.25*h-5*40-78)*1.2;
 if(!Number.isFinite(estimate)||estimate<1200||estimate>4000)return DEFAULT_BUDGET;
 return Math.round(estimate/50)*50;
}
export function localDate(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
export function shiftDate(key,days){const [y,m,d]=key.split('-').map(Number);return localDate(new Date(y,m-1,d+days,12));}
export function dateObject(key){const [y,m,d]=key.split('-').map(Number);return new Date(y,m-1,d,12);}
export function dayMeals(meals,key){return meals.filter(m=>m.date===key).sort((a,b)=>a.created-b.created);}
export function totals(meals,key,budget){const consumed=dayMeals(meals,key).reduce((s,m)=>s+Number(m.kcal),0);return {consumed,remaining:budget-consumed,progress:clamp(consumed/budget,0,1)};}
export function estimateKcal(kcal100,grams){return Number.isFinite(kcal100)&&kcal100>=0&&Number.isFinite(grams)&&grams>0?Math.round(kcal100*grams/100):null;}
export function validMeal(name,kcal,grams){return typeof name==='string'&&name.trim().length>0&&name.trim().length<=100&&Number.isFinite(kcal)&&kcal>=0&&kcal<=10000&&(grams===null||(Number.isFinite(grams)&&grams>=1&&grams<=5000));}
export function applyWeight(profile,weight,date=localDate()){const next={...profile,weight,reference:estimatedBudget(weight,profile.height),weights:[...(profile.weights||[]),{weight,date,created:Date.now()}]};if(!next.manualBudget)next.budget=next.reference;return next;}
export function saveEntry(meals,entry){return [...meals.filter(m=>m.id!==entry.id),entry];}
