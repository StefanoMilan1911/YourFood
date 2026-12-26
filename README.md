# YourFood

App personale per tracciare cibo, acqua, peso e allenamento. Sito statico (HTML/CSS/JS) su GitHub Pages, avvolto in una WebView Flutter per Android.

## Struttura
- `index.html`, `style.css`, `colors.css`, `app.js`, `foods.js`, `logo.png`: il sito. Devono restare nella radice perché GitHub Pages li serve da lì.
- `app-android/`: progetto Flutter (WebView che apre il sito). Si ricompila solo se cambia il codice Dart.
- `docs/`: formule, fonti e verifiche dei valori nutrizionali (USDA, tabelle NIH/LARN).

## Aggiornare il sito
```
git add .
git commit -m "descrizione"
git push
```
L'app Android carica il sito da GitHub Pages: dopo il push basta riaprirla.

## Dati
Salvati solo sul dispositivo (localStorage e copia nativa). Nessun dato personale è nel repository.

## Formule
- Basale (Mifflin-St Jeor): 10 × kg + 6,25 × cm − 5 × età, poi +5 uomo o −161 donna.
- Calorie base: basale × PAL (1,2 / 1,3 / 1,4).
- Sport: (MET − 1) × kg × ore.
- Mantenimento: calorie base + sport. Obiettivo: mantenimento × (1 + surplus), arrotondato a 10 kcal.
- Proteine: 1,8 g × kg. Grassi: il maggiore tra 25% dell'obiettivo ÷ 9 e 0,8 g × kg. Carboidrati: il resto.
- Porzione: valori ogni 100 g × grammi ÷ 100.
- Acqua: circa 30 ml per kg, più 400–800 ml per ora di sport (stima).
- Vitamine e minerali: USDA FoodData Central SR Legacy; riferimenti giornalieri NIH/LARN. Dettagli in `docs/`.
