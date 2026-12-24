# Meal Scan

**Photograph. Confirm. Keep your diary.**

Meal Scan is a bilingual (English and Greek), mobile-first Progressive Web App (PWA) that helps adults keep a personal meal diary and explore simple snack and meal ideas using ingredients they already have. Photos are processed locally on the device.

[**Open Meal Scan**](https://meal-scan.devs.surf/) · [Install on your phone](#install-the-app)

**Access:** Meal Scan is available publicly as an installable web app. No app account is needed.

![Meal Scan feature mockup showing dashboard and ingredient selection](docs/mockup.png)

*Illustrative product mockup based on the actual Meal Scan interface (appearance unchanged in v4). All diary figures shown are fictional examples, not calorie targets or user data.*

## What you can do

- **Meal photo recognition:** Photograph a meal or choose an image. A local SigLIP vision model suggests matches across 177 food types, including Greek dishes; unclear or non-food photos are rejected rather than being assigned a random guess.
- **Review before saving:** Choose the suggested food or enter it manually, and confirm the estimated portion and energy.
- **Personal diary:** Review dates, recorded meals, an adjustable illustrative daily energy reference and weight history.
- **My fridge:** Photograph visible ingredients or choose ingredients manually. Confirm the results and explore combinations for snacks and meals.
- **Ingredient ideas:** Compare 23 sample recipes, see missing ingredients, adjust quantities and save only what you confirm.
- **Greek or English:** Switch language at any time.

Recognition uses visual similarity across a limited list, not guaranteed percentages. It does not automatically choose a food or calories; tap the correct suggestion or enter the food manually. The fridge detector supports only five visible foods: apple, banana, orange, carrot and broccoli. Other ingredients can be selected manually. Photos do not reveal exact amounts, oil or hidden ingredients.

## Install the app

1. Open [meal-scan.devs.surf](https://meal-scan.devs.surf/) in your phone browser.
2. **iPhone / iPad:** Safari → Share → Add to Home Screen → Add.
3. **Android:** Chrome → Menu → Install app / Add to Home Screen.
4. Open the installed icon, choose a language, and enter the two onboarding details to begin your diary.

## My fridge example

<img src="docs/fridge-example.jpg" alt="Illustrative full refrigerator with visible fruits, vegetables and other ingredients" width="420">

This generated example photograph was used in testing. Five supported visible items were recognized on-device: apple, banana, orange, carrot and broccoli. The recognition did not identify every ingredient in the image. After confirmation, the app offers combinations using selected ingredients.

*AI-generated sample photograph, not a real user's fridge. No customer data.*

## Privacy and responsible use

- Meals, profile and weight history stay in local browser storage; they are not synced.
- Meal and fridge photos are processed temporarily on-device and are not uploaded or saved in the diary.
- The model files and recognition libraries may need an internet connection to download on first use; the photos are not sent to those providers.
- Clearing local browser data may erase your diary.

Meal Scan is an adult record-keeping tool, **not personalized dietary advice, a medical device or a prescription**. The initial editable energy reference uses fixed age and activity assumptions with the Mifflin–St Jeor equation; it is illustrative, not a limit or individual weight-loss goal. Energy and portion estimates are approximate. Check labels or an authoritative food database for specific products and confirm information yourself.

Models and sources: [Google SigLIP](https://huggingface.co/google/siglip-base-patch16-224) ([Xenova ONNX Q8 conversion](https://huggingface.co/Xenova/siglip-base-patch16-224/tree/4649052661e53c7000355844105f8a1792088239)), [YOLOS-tiny](https://huggingface.co/Xenova/yolos-tiny), [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/), [Transformers.js](https://huggingface.co/docs/transformers.js), [USDA FoodData Central](https://fdc.nal.usda.gov/).

---

## Ελληνικά

Το Meal Scan είναι ένα προσωπικό, δίγλωσσο ημερολόγιο γευμάτων για ενήλικες. Η έκδοση 4 συγκρίνει την εικόνα με 177 τύπους φαγητού, συμπεριλαμβανομένων ελληνικών πιάτων, και δεν εμφανίζει εικασίες σε ασαφείς ή άσχετες εικόνες.

- Φωτογράφισε το γεύμα και επιβεβαίωσε ή διόρθωσε τις ενδεικτικές θερμίδες και την ποσότητα.
- Δες το ημερολόγιο, την ιστορική καταγραφή βάρους και την επεξεργάσιμη αναφορά ενέργειας.
- Στο «Ψυγείο μου» φωτογράφισε ή επίλεξε υλικά και δες ιδέες για σνακ και γεύματα.

**Εγκατάσταση:** Άνοιξε [meal-scan.devs.surf](https://meal-scan.devs.surf/) στη συσκευή σου. Στο iPhone, Safari → Κοινή Χρήση → Προσθήκη στην οθόνη αφετηρίας. Στο Android, Chrome → Εγκατάσταση εφαρμογής.

Η εφαρμογή είναι δημόσια διαθέσιμη ως εγκαταστάσιμη web εφαρμογή. Οι εικόνες επεξεργάζονται στη συσκευή, δεν αποστέλλονται και δεν αποθηκεύονται στο ημερολόγιο. Οι εκτιμήσεις είναι ενδεικτικές· η εφαρμογή δεν δίνει εξατομικευμένο διαιτολόγιο.

## Develop or self-host

Meal Scan is a browser-native PWA with no server-side application API, no build step, no analytics and no secret configuration. A browser supporting WebAssembly is needed for local image recognition.

```bash
git clone https://github.com/neksigalas/meal-scan.git
cd meal-scan
npm test
python3 -m http.server 8080 --directory dist
```

Open `http://localhost:8080`. Use HTTPS for a hosted version to enable PWA installation and camera access. The static `dist/` directory is directly deployable to a suitable static hosting service. The online model and runtime libraries need a connection on first load. No recognition API key is required. Meal recognition first loads approximately 95 MB of vision weights plus the runtime; the photo never leaves your device.

### Source structure

- `dist/index.html`, `dist/style.css`, `dist/app.js` — mobile-first interface and local diary.
- `dist/scan.js`, `dist/fridge.js` — local photo inference and ingredient matching.
- `dist/core.js`, `dist/foods.js`, `dist/i18n.js` — energy reference, food estimates, sample recipes and bilingual display.
- `dist/manifest.webmanifest`, `dist/sw.js` — installation and service worker.
- `tests.mjs` — automated arithmetic, diary, catalog and ingredient-matching checks.
- `docs/` — product mockup and generated example photograph.

The model weights remain under their respective licenses (SigLIP and YOLOS-tiny: Apache-2.0). Online runtime libraries and data sources retain their respective licenses. No credentials, account data, private application data or image test fixtures are included.

## Recognition QA, v4

December 24, 2026: 15 real food photos were tested with the exact q8 vision model and JS filtering (matching intended type among suggestions for all 15; 12 top-ranked, three ambiguous); two unrelated images rejected. Eight photos were checked in the actual browser WASM runtime, and gallery/Greek unknown-image flow were verified. All 12 automated logic tests pass. A small sample is not a general accuracy claim and actual weights/calories remain estimates.

The binary embeddings consist of fixed public text descriptions only. To regenerate, download the text_model_uint8.onnx and tokenizer.json from the immutable Xenova ONNX revision into models/, install NumPy, onnxruntime==1.22.0 and tokenizers==0.21.1, then run node scripts/make-taxonomy.mjs > taxonomy.json followed by python scripts/build-food-embeddings.py. Do not commit generated model downloads, user photos or personal data.

## Version 5: framing and reliable updates

The full preview now shows all of the photo. If the full-image recognition is uncertain, two central crops are evaluated locally with unchanged primary rejection and strict recovery criteria. The user still selects and confirms every result. The app displays v5 and checks for service-worker updates when reopened while preserving diary data; an update button reloads without clearing personal data.

Extended regression: six independent stuffed-vegetable photos, including mixed gemista, peppers, tomatoes and two stuffed zucchini photos, all included the intended dish in suggestions (five top-ranked). All previous 15 food and two rejection photos retained results. Browser verified correct recognition of a stuffed-vegetable example, full framing recovery and plant rejection, and updating an existing test diary retained its prior entry. 13 automated checks passed. No original user photo, screenshot, or derived test image is included.

## Version 6: Greek cooked dishes

Expanded the public text-only recognition catalog by 30 familiar Greek foods, including roasted vegetables, ladera, okra, gigantes, stews, giouvetsi and regional baked dishes. All photos remain on-device. Uncertain dishes remain optional candidates without any uncalibrated percentage. Previous diary and service-worker update behavior remain intact.

Local regression included independent briam and giouvetsi photographs, earlier stuffed-vegetable classes, common meals, and two unrelated non-food images. Specific stuffed zucchini is now a separate catalog choice. All unrelated photos still rejected. These are small-sample QA checks, not a universal recognition guarantee. No user photographs or image fixtures are distributed.
