# RETOUCHER | KOTOVA — сайт-портфоліо

Статичний сайт (HTML + CSS + JavaScript) без збирання: працює на GitHub Pages як є.

Адреса: https://urbanauto.github.io/retoucher_kotova/

## Структура

```
index.html        головна
portfolio.html    портфоліо (фільтри, сітка/список)
case.html         сторінка кейсу (?w=назва-роботи)
services.html     послуги, пакети, калькулятор, процес
about.html        про мене
reviews.html      відгуки
faq.html          питання і відповіді
contact.html      форма заявки і контакти
privacy.html      політика конфіденційності
terms.html        умови співпраці
404.html          сторінка «Цей кадр ще в ретуші»

js/data.js        ← ВЕСЬ ЗМІСТ: роботи, послуги, ціни, FAQ, відгуки, контакти
js/core.js        хедер, меню, мова, тема, анімації, лайтбокс
js/compare.js     слайдер До/Після
js/pages.js       логіка сторінок
css/style.css     стилі (кольори — на початку файлу)
assets/works/     фото робіт
fonts/            шрифти Cormorant Garamond та Inter (woff2)
```

## Як додати нову роботу

1. Створіть папку `assets/works/назва-роботи/` (латиницею, через дефіс).
2. Покладіть туди `after.jpg` і `before.jpg` (однаковий розмір і кадрування, sRGB, до 2400 px).
3. Зробіть зменшені копії (в Терміналі Mac, з папки роботи):
   ```
   sips --resampleWidth 720 -s formatOptions 82 after.jpg --out after-sm.jpg
   sips --resampleWidth 720 -s formatOptions 82 before.jpg --out before-sm.jpg
   sips -Z 24 after.jpg --out after-lq.jpg
   sips -Z 24 before.jpg --out before-lq.jpg
   ```
4. Додайте запис у `works` у файлі `js/data.js` (скопіюйте будь-який наявний і змініть).
   `w` і `h` — ширина й висота фото в пікселях.

## Ціни, відгуки, цифри

- Ціни: `js/data.js` → `services[].price` (число в USD або `null` = «за запитом»).
  Курси для перемикача валют — `rates` (наприклад `EUR: 0.92, UAH: 41.5`).
- Знижки пакетів — `packages[].discount` (відсотки).
- Відгуки — масив `reviews` (лише реальні, зі згоди авторів). Блок на головній і пункт «Відгуки» в меню з'являться автоматично.
- Блок «Працювала з» — масив `team` (лише реальні замовлення). З'явиться на головній і в «Про мене» автоматично.
- Цифри «Факти» — масив `stats`. Блок з'явиться автоматично.

## Як переглянути локально

```
cd ~/Desktop/Ретуш/сайт
python3 -m http.server 8080
```
і відкрийте http://localhost:8080

## Як опублікувати зміни

```
cd ~/Desktop/Ретуш/сайт
git add -A
git commit -m "Оновлення"
git push
```
Через 1–2 хвилини зміни з'являться на сайті.
