DERA & Co. CRM launcher (v2)

DEPLOY (GitHub Pages)
1. Naya repository banayein aur is folder ki SARI files upload karein (index.html ka naam same rakhein).
2. Settings > Pages > Branch: main, folder: / (root) > Save.
3. Hosted HTTPS URL Chrome mein kholein > Install app.

UPDATE KAISE KAREIN
- Koi bhi file badlein to sw.js mein CACHE ka naam badal dein (dera-launcher-v3, v4...).
- Installed app mein "A new version is ready" banner aayega > Update dabayein.

OPEN CRM KA TAREEQA
- Default: CRM naye browser view mein khulta hai (EMBED = false).
- App ke andar full-screen kholne ke liye index.html mein EMBED = true karein, lekin pehle Apps Script
  doGet() mein .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL) lagayein aur deployment
  "Anyone" access par rakhein. Agar login ya page khali aaye to EMBED = false par wapas aa jayein.

NOTES
- Yeh launcher koi credentials ya CRM data store nahi karta.
- Apps Script ka URL public repo mein nazar aayega; CRM ka apna login/access control zaroori hai.
- Internet zaroori hai. Live hosting aur installation yahan test nahi hui.
