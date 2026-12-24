// The UI language is stored separately so existing diary/profile storage remains unchanged.
export const LANGUAGE_KEY='meal-scan-language-v1';
function readLang(){try{return localStorage.getItem(LANGUAGE_KEY)==='en'?'en':'el';}catch{return 'el';}}
let current=readLang();
export const getLanguage=()=>current;
export const locale=()=>current==='en'?'en-GB':'el-GR';
export const tr=(el,en)=>current==='en'?en:el;
export function setLanguage(lang){current=lang==='en'?'en':'el';try{localStorage.setItem(LANGUAGE_KEY,current);}catch{}return current;}
export function syncLanguage(){current=readLang();return current;}
export const translateNumber=n=>Number(n).toLocaleString(locale(),{maximumFractionDigits:1});

export const STATIC={
'Ο διεθνής κατάλογος βασίζεται στα ':'The international catalog is adapted from ',
' (CC BY-SA 4.0, προσαρμοσμένα ονόματα, κατηγορίες και περιγραφές). Οι διατροφικές αναφορές προέρχονται από USDA FoodData Central FNDDS 2021–23 (CC0). Δεν υπολογίζονται αυτόματα θερμίδες όταν δεν υπάρχει διαθέσιμη διατροφική αντιστοίχιση.':' (CC BY-SA 4.0, adapted names, categories and descriptions). Nutrition references are from USDA FoodData Central FNDDS 2021–23 (CC0). Calories are not calculated automatically when no nutritional match is available.',
'Διατροφική αναφορά USDA (αναζήτηση στα αγγλικά)':'USDA nutritional reference (search in English)',
'π.χ. chicken curry':'e.g. chicken curry',
'Το δικό σου ημερολόγιο γευμάτων και ενδεικτικής ενέργειας.':'Your personal meal diary and estimated energy tracker.',
'Κάθε γεύμα, μία στιγμή.':'Every meal, a moment.',
'Το ημερολόγιο φαγητού σου':'Your food diary',
'Ρυθμίσεις':'Settings',
'ΞΕΚΙΝΑΜΕ':'LET’S GET STARTED',
'Μια απλή ματιά':'A simple look',
'στα γεύματά σου.':'at your meals.',
'Δύο μικρές πληροφορίες για το προσωπικό σου ημερολόγιο.':'Two quick details for your personal food diary.',
'Πόσα κιλά είσαι;':'What is your weight?',
'Τι ύψος έχεις;':'How tall are you?',
'Ξεκίνα το ημερολόγιο':'Start my diary',
'Για ενήλικες. Η εφαρμογή δημιουργεί μια ενδεικτική αναφορά συντήρησης με υποθέσεις για ηλικία, φύλο και δραστηριότητα, όχι εξατομικευμένο στόχο ή συμβουλή δίαιτας. Μπορείς να την αλλάξεις στις ρυθμίσεις. Τα στοιχεία φυλάσσονται σε αυτή τη συσκευή.':'For adults. The app creates an illustrative maintenance reference using assumptions about age, sex and activity, not a personalised target or dietary advice. You can adjust it in Settings. Your data stays on this device.',
'ΣΗΜΕΡΑ':'TODAY',
'Το πιάτο σου.':'Your plate.',
'Σήμερα':'Today',
'Επιλογή ημερομηνίας':'Choose a date',
'ΗΜΕΡΗΣΙΑ ΑΝΑΦΟΡΑ':'DAILY REFERENCE',
'Ενδεικτική':'Illustrative',
'kcal υπόλοιπο':'kcal remaining',
'Καταγράφηκαν':'Logged',
'Αναφορά':'Reference',
'Ενδεικτική παρακολούθηση, όχι όριο για το φαγητό σου.':'Illustrative tracking, not a food limit.',
'Φωτογράφισε το γεύμα':'Photograph your meal',
'Από συλλογή':'From gallery',
'Χειροκίνητα':'Enter manually',
'Καταχώρισε νέο βάρος':'Log new weight',
'Γεύματα':'Meals',
'Κανένα γεύμα ακόμα':'No meals yet',
'Πρόσθεσε το πρώτο σου γεύμα με φωτογραφία ή χειροκίνητα.':'Add your first meal using a photo or manual entry.',
'Οι θερμίδες από εικόνα είναι μόνο προσεγγίσεις. Η φωτογραφία δεν αποκαλύπτει βάρος, λάδι ή κρυμμένα συστατικά.':'Calories from images are only estimates. A photo cannot reveal weight, oils or hidden ingredients.',
'Η ΚΑΤΑΓΡΑΦΗ ΣΟΥ':'YOUR DIARY',
'Ιστορικό.':'History.',
'Τελευταίες 7 ημέρες':'Last 7 days',
'Ιστορικό βάρους':'Weight history',
'Νέο βάρος':'New weight',
'Κύρια πλοήγηση':'Main navigation',
'Νέα φωτογραφία':'New photo',
'Ιστορικό':'History',
'ΝΕΑ ΚΑΤΑΓΡΑΦΗ':'NEW ENTRY',
'Το γεύμα σου':'Your meal',
'Κλείσιμο':'Close',
'Φωτογραφία του γεύματος':'Meal photo',
'Τι έφαγες;':'What did you eat?',
'π.χ. Τοστ':'e.g. Toasted sandwich',
'Εκτιμώμενη ποσότητα':'Estimated portion',
'Εκτιμώμενη ενέργεια':'Estimated energy',
'Επιβεβαίωσε ή διόρθωσε την ποσότητα και την ενέργεια πριν αποθηκεύσεις.':'Confirm or correct the portion and energy before saving.',
'Καταχώριση γεύματος':'Log meal',
'Διαγραφή γεύματος':'Delete meal',
'ΠΡΟΣΩΠΙΚΟ ΗΜΕΡΟΛΟΓΙΟ':'PERSONAL DIARY',
'Βάρος':'Weight',
'Ύψος':'Height',
'Δείκτης BMI: ':'BMI: ',
'. Απλός αριθμητικός δείκτης, όχι διάγνωση.':'. A simple numerical indicator, not a diagnosis.',
'Ημερήσια αναφορά ενέργειας':'Daily energy reference',
'Χρήση αυτόματης αναφοράς':'Use automatic reference',
'Οι ανάγκες διαφέρουν ανά ηλικία, φύλο και δραστηριότητα. Η αναφορά δεν καθορίζει τι πρέπει να φας. Δεν συνιστάται ως εργαλείο δίαιτας για ανηλίκους, εγκύους ή θηλάζουσες. ':'Needs vary by age, sex and activity. The reference does not prescribe what to eat. It is not recommended as a dieting tool for minors, pregnant or breastfeeding people. ',
'Περισσότερα':'Learn more',
'Αποθήκευση':'Save',
'Μόνο το προφίλ, τα ονόματα γευμάτων και οι εκτιμήσεις αποθηκεύονται στη συσκευή. Οι φωτογραφίες δεν αποθηκεύονται ούτε αποστέλλονται. Η αναγνώριση γίνεται τοπικά· για την πρώτη χρήση κατεβαίνει το μοντέλο AI. ':'Only your profile, meal names and estimates are saved on this device. Photos are neither saved nor uploaded. Recognition runs locally; the AI model is downloaded on first use. ',
'Πηγές και ιδιωτικότητα':'Sources and privacy',
'ΚΑΤΑΓΡΑΦΗ ΒΑΡΟΥΣ':'WEIGHT LOG',
'Τρέχον βάρος':'Current weight',
'Η αυτόματη αναφορά συντήρησης θα ενημερωθεί. Η χειροκίνητη αναφορά, αν έχεις ορίσει, δεν αλλάζει.':'The automatic maintenance reference will update. A manually set reference, if any, stays unchanged.',
'Καταχώριση':'Log weight',
'Πηγές · Meal Scan':'Sources · Meal Scan',
'Νέα έκδοση: ανανέωσε':'New version: refresh',
'Η εφαρμογή είναι ημερολόγιο για ενήλικες, όχι σύστημα ιατρικής αξιολόγησης ή οδηγός δίαιτας. Η αρχική αναφορά συντήρησης χρησιμοποιεί την εξίσωση Mifflin–St Jeor (':'The app is an adult food diary, not a medical assessment or diet guide. Its initial maintenance reference uses the Mifflin–St Jeor equation (',
'πηγή':'source',
'), με σταθερές υποθέσεις: ηλικία 40 ετών, μέσος όρος των εξισώσεων των δύο φύλων και χαμηλή δραστηριότητα (συντελεστής 1,2). Στρογγυλοποιείται στις 50 kcal· δεν είναι προσωπική σύσταση. Εκτός εύλογου εύρους χρησιμοποιείται η γενική αναφορά 2.000 kcal, όπως εξηγεί η ':') with fixed assumptions: age 40, the midpoint of the two sex-specific equations and low activity (factor 1.2). It is rounded to 50 kcal and is not a personal recommendation. Outside the reasonable input range, the general 2,000 kcal reference is used, as explained by the ',
'. Ο ακριβέστερος προγραμματισμός απαιτεί ηλικία, φύλο, ύψος, βάρος και δραστηριότητα (':'. More accurate planning requires age, sex, height, weight and activity (',
'Η αναγνώριση φωτογραφίας χρησιμοποιεί το μοντέλο ':'Photo recognition uses the ',
' (Apache-2.0) και ':' (Apache-2.0) model and ',
'. Το μοντέλο συγκρίνει την εικόνα με 2.537 τύπους φαγητού, συμπεριλαμβανομένων ελληνικών πιάτων. Οι προτάσεις δεν είναι βεβαιότητα και η εφαρμογή δεν επιλέγει αυτόματα φαγητό ή θερμίδες. Η φωτογραφία παραμένει προσωρινά στη μνήμη κατά την αναγνώριση και διαγράφεται από τη μνήμη του app όταν αποθηκεύσεις ή ακυρώσεις. Δεν αποθηκεύεται ούτε αποστέλλεται σε διακομιστή.':'. The model compares the photo with 2,537 food types, including Greek dishes. Suggestions are not certainties and the app does not select a food or calories automatically. Photos are held temporarily in memory for recognition, then removed from the app when you save or cancel. They are never saved or uploaded to a server.',
'Οι ενδεικτικές τιμές ενέργειας είναι στρογγυλοποιημένες γενικές προσεγγίσεις για τυπικά τρόφιμα και ποσότητες, όχι ακριβή μέτρηση ή εγγυημένη εγγραφή από βάση δεδομένων. Για συγκεκριμένα προϊόντα έλεγξε την ετικέτα τους ή χρησιμοποίησε το ':'The illustrative energy values are rounded general estimates for typical foods and portions, not accurate measurements or guaranteed database records. For specific products, check the label or consult ',
'. Διόρθωσε την ποσότητα και την ενέργεια πριν από την καταχώριση.':'. Correct the portion and energy before logging.',
'Τα στοιχεία αποθηκεύονται στον τοπικό browser, μπορούν να χαθούν αν διαγράψεις τα δεδομένα του και δεν συγχρονίζονται. Για την πρώτη χρήση πρέπει να φορτωθούν τα αρχεία του μοντέλου και η βιβλιοθήκη από τρίτους· οι φωτογραφίες δεν αποστέλλονται εκεί και δεν αποθηκεύονται στο ημερολόγιο.':'Data is stored in this browser, may be lost if its data is cleared, and is not synchronised. The first use requires downloading the model and library from third parties; photos are never sent there or saved in the diary.',
'Επιστροφή στο ημερολόγιο':'Back to the diary',
'Το ψυγείο μου':'My Fridge',
'Φωτογράφισε τα υλικά σου ή επίλεξέ τα':'Photograph or choose your ingredients',
'ΙΔΕΕΣ ΜΕ ΚΑΘΗΜΕΡΙΝΑ ΥΛΙΚΑ':'EVERYDAY INGREDIENT IDEAS',
'Το ψυγείο μου.':'My Fridge.',
'Πίσω':'Back',
'Ανακάλυψε απλούς συνδυασμούς για σνακ και γεύματα. Δεν είναι εξατομικευμένο πρόγραμμα διατροφής· διάλεξε ό,τι σου αρέσει και προσαρμόζεται στις ανάγκες σου.':'Discover simple snack and meal combinations. This is not a personalised diet plan; choose what you enjoy and adapt it to your needs.',
'Φίλτρο ιδεών':'Filter ideas',
'Τι έχεις διαθέσιμο;':'What do you have available?',
'Φωτογράφισε το ψυγείο. Η αναγνώριση στη συσκευή καλύπτει λίγα ορατά τρόφιμα, όπως φρούτα και λαχανικά, όχι κλειστές συσκευασίες.':'Photograph your fridge. On-device recognition covers a few visible foods, such as fruit and vegetables, not sealed packaging.',
'Φωτογραφία ψυγείου':'Photograph fridge',
'Προσωρινή φωτογραφία ψυγείου':'Temporary fridge photo',
'Αφαίρεση φωτογραφίας':'Remove photo',
'Επίλεξε τα υλικά':'Choose ingredients',
'Επιβεβαίωσε όσα έχεις, πρόσθεσε ή αφαίρεσε υλικά από τη λίστα.':'Confirm what you have, and add or remove ingredients from the list.',
'Διαθέσιμα υλικά':'Available ingredients',
'Βρες ιδέες με τα υλικά μου':'Find ideas with my ingredients',
'Δες όλες τις ιδέες':'Browse all ideas',
'Προτάσεις γευμάτων':'Meal ideas',
'Η αναγνώριση υλικών στο ψυγείο χρησιμοποιεί το μοντέλο ':'Fridge ingredient recognition uses the ',
'. Αναγνωρίζει λίγα ορατά τρόφιμα (μήλο, μπανάνα, πορτοκάλι, καρότο, μπρόκολο). Χωρίς επιτυχή αναγνώριση, επίλεξε υλικά χειροκίνητα. Η φωτογραφία δεν αποθηκεύεται ούτε αποστέλλεται.':'. It recognises a few visible foods (apple, banana, orange, carrot, broccoli). If recognition is unavailable, choose ingredients manually. The photo is never saved or uploaded.',

'Όλα':'All',
'Σνακ':'Snacks',
'Οι ποσότητες είναι παραδείγματα μερίδας και οι θερμίδες ενδεικτικές τιμές από το τοπικό αρχείο τροφίμων. Μπορείς να τις αλλάξεις πριν από την καταχώριση. Δεν προστίθεται τίποτα στο ημερολόγιο χωρίς επιβεβαίωση. ':'Portions are examples and calories are illustrative values calculated from the local food catalog. You can adjust them before logging. Nothing is added to your diary without confirmation. ',
'Οι ιδέες του ψυγείου υπολογίζονται με άθροισμα των ενδεικτικών τιμών ενέργειας των επιμέρους υλικών για συγκεκριμένες ποσότητες. Είναι παραδείγματα, όχι εξατομικευμένες οδηγίες διατροφής.':'My Fridge ideas are calculated by adding the illustrative energy values of each ingredient for specified portions. They are examples, not personalised dietary guidance.'
};
// Record static text and attributes once, before dynamic rendering; preserve SVGs and links.
let textNodes=[],attributes=[];
export function initStatic(root=document){
 textNodes=[];attributes=[];
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){const value=n.nodeValue;if(Object.hasOwn(STATIC,value))textNodes.push([n,value]);}
 for(const node of root.querySelectorAll('[aria-label],[alt],[title],[placeholder],meta[name=description]')){
  for(const name of ['aria-label','alt','title','placeholder','content']){
   const value=node.getAttribute(name);if(value!==null&&Object.hasOwn(STATIC,value))attributes.push([node,name,value]);
  }
 }
}
export function translateStatic(){document.documentElement.lang=current;for(const [n,value] of textNodes)if(n.isConnected)n.nodeValue=tr(value,STATIC[value]);for(const [node,name,value] of attributes)if(node.isConnected)node.setAttribute(name,tr(value,STATIC[value]));}
export function updateSwitch(button){if(!button)return;button.textContent=tr('EN','ΕΛ');button.setAttribute('aria-label',tr('Αλλαγή γλώσσας σε Αγγλικά','Change language to Greek'));button.title=button.getAttribute('aria-label');button.setAttribute('lang',tr('en','el'));}
export function bindLanguageSwitch(button,onChange=()=>{}){updateSwitch(button);button.onclick=()=>{setLanguage(current==='el'?'en':'el');translateStatic();updateSwitch(button);onChange();};}
