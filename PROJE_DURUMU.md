# Korney & Eva — şarkılı site

20 tam şarkı içeren kişisel inceleme sitesi yayımlandı ve kullanıcı tarafından beğenildi.
Son talep: bu sürümü GitHub'a yükleyip asıl yayına almak.
Hedef adres: https://korneyyeva.com
Diller: uk, en

Boş şarkı/video, hakkında ve sosyal bölümleri menüleriyle birlikte gizlenir.
İçerik eklenince görünür; fotoğraf/şarkı/biyografi temel yayını engellemez.
Fotoğraf yoksa sade sanatçı başlığı kullanılır.

Fotoğraf: /images/artists/korney-yeva/hero-ca61c367.png
1536×1024 PNG; orijinal dosya değiştirilmedi.

Kullanıcının verdiği hesaplar:
- YouTube: https://www.youtube.com/@KorneyEvaMusic
- Instagram: https://www.instagram.com/korneyevamusic/
- TikTok: https://www.tiktok.com/@korneyevamusic
- Spotify: https://open.spotify.com/artist/0btAJOHkp0xD5HF2N64fH5

Yapılandırma, üretim derlemesi ve açık dillerin HTTP kontrolleri geçti.
Gerçek masaüstü/mobil tarayıcı kontrolü ve yayın kurulumu henüz tamamlanmadı.
PublicationApproved=false ve noindex korunur. DNS değişmedi.

## 18 Eylül 2026 tasarım güncellemesi

Tasarım isteği: Korney & Eva sitesini Samir & Leyla ile aynı tasarıma getirmek.
Hedef depo: fbfeyzi-beep/korney-yeva-website.
Samir & Leyla deposunun 9c04675d4eaf1be4527dd26b7f4a2f4632f89cf1 sürümüyle karşılaştırıldı.
app/globals.css dosyasındaki referans tasarım bloğu aynen korunur.

- Altın vurgu rengi #cbb88b ile eşitlendi.
- Referanstaki masaüstü/mobil yazı ölçüleri, boşluklar, başlık ve marka & işareti geri getirildi.
- Dört resmi platform aynı ikon düzeninde dört eşit sütuna yerleştirildi.
- Mobil menüde dört platform bağlantısının taşmasını önleyen satır kaydırma eklendi.
- Tasarım önizlemesini aşağı iten taslak bilgi şeridi kaldırıldı; noindex ve yayın kontrolü korunur.

Fotoğrafın SHA-256 değeri değişmedi:
ca61c367257340897f65f475d1d3de96d1b3a1d3ed08ce8ada1c5b8fbfddfd05

Kontroller: npm ci --offline, npm test, npm run build ve
node scripts/smoke.mjs korney-yeva başarıyla tamamlandı.
uk/en sayfaları HTTP 200; fotoğraf, bağlantılar, dil yönlendirmesi ve robots kuralları geçti.
Referans CSS karşılaştırması ve fotoğrafın birebir aynı kaldığı doğrulandı.
Gerçek tarayıcı kontrolü tamamlanmadı: yerel önizleme ERR_BLOCKED_BY_CLIENT ile engellendi.

GitHub bağlantısı bu kontrol sırasında yalnızca Samir & Leyla deposunu görüyordu;
Korney deposu erişim isteği 404 döndü. Bu değişiklikler henüz GitHub'a yüklenmedi.
Vercel yayını ve DNS değişikliği yapılmadı; publicationApproved=false korunur.
Sonraki adım: güncelleme dosyalarını Korney deposuna yüklemek, Vercel önizlemesinde
masaüstü/mobil kontrolünü tamamlamak ve ardından yayını kurmak.

## 18 Eylül 2026 — tamamlanan şarkı kataloğu

Kullanıcı bütün yayımlanmış şarkıların eklenmesini istedi ve vidIQ bağlantısını tamamladı.
Resmî kanal @KorneyEvaMusic / UCjWCGKhfQK-sh17YDKYhaeQ.
Kaynak kanal adı Korney&Eva; görünür sanatçı adı Korney & Eva, monogram KE olarak düzeltildi.
Domain ve proje klasörü aynı kaldı.

Kanalda 40 yayımlanmış video bildirildi. Alınan listeler 20 tam şarkı ve 20 Shorts içeriyor;
40 benzersiz video kimliği toplam sayıyla eşleşti. Canlı yayın ya da başka eksik video kalmadı.
Bu, sorgu anındaki yayımlanmış içeriklerin kaydıdır; özel, listelenmemiş veya planlanmış içerikler kapsam dışıdır.

- 10 Korney, 9 Eva, 1 düet.
- En yeni şarkı: Ви мої кохані — Korney — 2026-09-18 — 3:23.
- En eski şarkı: Мама прости мене — Korney — 2026-08-31 — 5:00.
- Мама прости мене başlığı kanal adını da içeriyor; resmî eş Shorts (VwQCSEBJ4fE)
  açıkça Korney olarak etiketlediği için tekli Korney kategorisinde gösterildi.
- Başlıkların yalnızca sanatçı öneki ve Official Audio / Офіційне аудіо son eki temizlendi.
- Kaynak Ukraynaca şarkı isimleri, süreleri, yayın tarihleri ve video kimlikleri korundu.
- Kapak URL'leri vidIQ'nun YouTube verisinden alındı. Bazıları maxresdefault, bazıları sddefault.
  Gerçek görsel ölçüleri bu ortamda alınamadığı için boyut bilgileri uydurulmadı.
- Kapaklar uzak kaynaktan doğrudan, yeniden sıkıştırılmadan ve kırpılmadan yüklenir.
  Kaynak zaman aşımı nedeniyle bu görsellerin gerçek tarayıcı kontrolü halen bekliyor.
- Ana fotoğraf değiştirilmedi; hakkında bölümünde de aynı orijinal dosya kullanılır.
- Kısa Ukraynaca/İngilizce tanıtım metni katalogda görülen müzik dili ve temalara dayanır.

Site son yayın, bütün şarkılar, sanatçı filtreleri, arama, ızgara/liste görünümü,
hakkında ve sosyal medya bölümlerini içerir. Katalogda Shorts tekrarları gösterilmez.
Çalışma esnasında GitHub hedef deposu tekrar 404 döndü; yükleme ve canlı yayın yapılmadı.
Yayın bayrakları, önceki ortam sınırlamaları ve tarayıcı kontrolü gerekliliği devam eder.

## Kişisel inceleme bağlantısı

Kullanıcı, son halini açıp incelemek için bir hosting bağlantısı istedi.
Mevcut Next.js uygulaması STATIC_EXPORT=true ile statik olarak derlenip
Sites üzerinde yalnızca sahibinin erişebildiği inceleme sitesine aktarılır.
Proje kimliği .openai/hosting.json içindedir; aynı proje yeniden kullanılmalıdır.
Bu, korneyyeva.com domain yayını değildir. GitHub hedef deposu ve DNS değiştirilmez.
publicationApproved=false ve noindex korunur; kullanıcı gerçek sayfayı bu bağlantıda inceleyebilir.
Normal npm run build davranışı ve Next.js/Vercel desteği korunur.

## Kullanıcı yayın onayı ve GitHub aktarımı

Kişisel inceleme başarıyla yayımlandı:
https://korney-eva-inceleme.fb-feyzi.chatgpt.site
Sites kaynak sürümü: 835d9886c6a0209776828a84769cd28ce8262785.
Bu inceleme sürümü halen noindex ve yalnızca sahibinin erişimine açıktır.

Kullanıcı "güzel şimdi bunu githuba yükleyip sonra yayına" dedi.
Bu açık onay doğrultusunda publicationApproved=true ayarlandı; tasarım değişmedi.
vercel.json üretim derlemesinde build:publish kullanır. Önizlemeler noindex kalır.

GitHub kontrolü: Korney deposu 404; bağlantının depo listesinde yalnızca
fbfeyzi-beep/samir-leyla-website var. Hedef depoya hiçbir yazma yapılmadı.
Vercel team_jVBT8Aw3hR48h39AbS5f1WJJ içinde yalnızca adem-meryem projesi görünüyor;
o projeye dokunulmadı. Vercel CLI kimlik bilgisi bulunmuyor.
Kullanıcı GitHub uygulamasına korney-yeva-website erişimini ekledikten sonra
hedef deponun güncel dosyaları okunmalı, farklar aktarılmalı ve Korney için
Vercel kurulumu tamamlanmalıdır. Gerçek tarayıcı kontrolü Vercel önizlemesinde bekliyor.

Yerel yayın kontrolleri geçti: npm test; VERCEL_ENV=production npm run build:publish;
PUBLISH_SITE=true VERCEL_ENV=production node scripts/smoke.mjs korney-yeva.
İki dilde de 20 şarkı, görsel/şarkı bağlantıları, canonical, indeksleme,
ana sayfa yönlendirmesi ve robots kuralları doğrulandı.
