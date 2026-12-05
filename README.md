# Fan arenasi

O‘zbek tilidagi yakka o‘yinlar katalogi. Bitta sahifada Python poygasi, turniket jurnali asosidagi tergov, server navbatchiligi va algoritmlar turnirini botlar bilan o‘ynash mumkin. Natijalar shu brauzerda saqlanadi.

## Mahalliy sinov

Repo papkasida `python3 -m http.server 8000` buyrug‘ini ishga tushiring va `http://localhost:8000` manzilini oching.

## GitHub Pages

Settings → Pages bo‘limida **Deploy from a branch**, **main**, **/ (root)** ni tanlang. Barcha resurslar repo manziliga nisbatan yuklanadi.

## O‘yin qo‘shish

`games/` ichida o‘yin uchun papka oching. JavaScript moduli `mount(root, { signal, result })` funksiyasini eksport qiladi. Interfeysni berilgan ShadowRoot ichida chizing. Katalogga qaytilganda signal bekor qilinadi. Taymerlar va tovushlarni shu paytda to‘xtating. Yakuniy ballni `result(ball)` bilan yuboring. Modulni `app.js` dagi o‘yinlar ro‘yxatiga kiriting.

Poygadagi avtomobil modeli mualliflari va litsenziyasi `games/race/MODEL-CREDITS.txt` ichida.
