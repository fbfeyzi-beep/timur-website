# Timur website

Rusça şarkı söyleyen Bakılı Timur'un resmî sitesi (RU varsayılan + AZ + EN).
Korney & Eva sitesinin altyapısından kopyalandı (18.12.2026).

- Sanatçı: `artists/timur/artist.json`, şarkılar: `artists/timur/songs.json`.
- Henüz çıkmamış şarkılar `"upcoming": true` ile "Скоро" kartı olarak görünür (bağlantı yok).
- Şarkı YouTube'a çıkınca: Actions "Sarki ve video yonetimi" → add (aynı başlıklı "yakında" kaydı yayınlanmış kayda çevrilir, kare kapak korunur, en üste çıkar).
- Kare kapaklar, hero ve about görseli: `AI-Muzik-Kanallari\araclar\site\timur\hazirla.py` (yazısız 16:9 4K kapaklardan).

## Kontrol
```bash
npx tsc --noEmit && npm test && npm run build && node scripts/smoke.mjs timur
node --test .github/catalog/manage.test.mjs && node .github/catalog/manage.mjs check
```
