# Meal Scan

**Photograph. Confirm. Keep your diary.**

Meal Scan is a bilingual (English and Greek), mobile-first Progressive Web App (PWA) that helps adults keep a personal meal diary and explore simple snack and meal ideas using ingredients they already have. Photos are processed locally on the device.

[**Open Meal Scan**](https://meal-scan.devs.surf/) · [Install on your phone](#install-the-app)

**Access:** Meal Scan is available publicly as an installable web app. No app account is needed.

![Meal Scan feature mockup showing dashboard and ingredient selection](docs/mockup.png)

*Illustrative product mockup based on the actual Meal Scan v3 interface. All diary figures shown are fictional examples, not calorie targets or user data.*

## What you can do

- **Meal photo recognition:** Photograph a meal or choose an image. An on-device model suggests matches within 101 food categories.
- **Review before saving:** Choose the suggested food or enter it manually, and confirm the estimated portion and energy.
- **Personal diary:** Review dates, recorded meals, an adjustable illustrative daily energy reference and weight history.
- **My fridge:** Photograph visible ingredients or choose ingredients manually. Confirm the results and explore combinations for snacks and meals.
- **Ingredient ideas:** Compare 23 sample recipes, see missing ingredients, adjust quantities and save only what you confirm.
- **Greek or English:** Switch language at any time.

Recognition is probabilistic and covers a limited list. The fridge detector supports only five visible foods: apple, banana, orange, carrot and broccoli. Other ingredients can be selected manually. Photos do not reveal exact amounts, oil or hidden ingredients.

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

Models and sources: [Swin Food-101](https://huggingface.co/onnx-community/swin-finetuned-food101-ONNX), [YOLOS-tiny](https://huggingface.co/Xenova/yolos-tiny), [ONNX Runtime Web](https://onnxruntime.ai/docs/tutorials/web/), [Transformers.js](https://huggingface.co/docs/transformers.js), [USDA FoodData Central](https://fdc.nal.usda.gov/).

---

## Ελληνικά

Το Meal Scan είναι ένα προσωπικό, δίγλωσσο ημερολόγιο γευμάτων για ενήλικες.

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

Open `http://localhost:8080`. Use HTTPS for a hosted version to enable PWA installation and camera access. The static `dist/` directory is directly deployable to a suitable static hosting service. The online model and runtime libraries need a connection on first load. No recognition API key is required.

### Source structure

- `dist/index.html`, `dist/style.css`, `dist/app.js` — mobile-first interface and local diary.
- `dist/scan.js`, `dist/fridge.js` — local photo inference and ingredient matching.
- `dist/core.js`, `dist/foods.js`, `dist/i18n.js` — energy reference, food estimates, sample recipes and bilingual display.
- `dist/manifest.webmanifest`, `dist/sw.js` — installation and service worker.
- `tests.mjs` — automated arithmetic, diary, catalog and ingredient-matching checks.
- `docs/` — product mockup and generated example photograph.

The model weights remain under their respective licenses (Swin Food-101 and YOLOS-tiny: Apache-2.0). Online runtime libraries and data sources retain their respective licenses. No credentials, account data, private application data or image test fixtures are included.
