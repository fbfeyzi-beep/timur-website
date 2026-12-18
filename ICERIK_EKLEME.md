# Siteleri baştan kurmadan güncelleme

Bu paket Samir & Leyla referansını ve altı bağımsız yeni siteyi içerir:
Korney & Yeva, John & Jenna, Eren & Neva, Şahin & Sara, BestGuys-H2O ve Edgar.
Samir & Leyla'nın canlı sitesine bu paketteki değişiklikler gönderilmemiştir.

## Bana ne göndermen yeterli?

- Fotoğraf değişimi: Sanatçı adı ve yeni orijinal fotoğraf. Görsel yeniden kodlanmadan eklenir.
- Yeni şarkı/video: Sanatçı adı, başlık, doğrudan video bağlantısı ve varsa orijinal kapak.
  Süre, yayın tarihi ve söyleyen kişi yalnızca doğrulanmış bilgiyle doldurulur.
- Hesap değişimi: Sanatçı adı, platform ve yeni profil bağlantısı.
- Metin değişimi: Sanatçı adı ve kullanılmasını istediğin metin.

Şarkılar ve fotoğraflar tek tek eklenebilir. Boş şarkı/video, hakkında ve takip
bölümleri görünmez. İçerik eklendiğinde bölüm ve menüsü otomatik görünür.
Fotoğrafsız siteler sade sanatçı başlığıyla açılır. Başka sanatçıya ait görsel kullanılmaz.

## Teknik dosyalar

| Değişiklik | Dosya |
|---|---|
| İsim, fotoğraf, hesap, domain, biyografi, diller | artists/SANATCI/artist.json |
| Şarkılar veya Edgar videoları | artists/SANATCI/songs.json |
| Orijinal görseller | public/images/artists/SANATCI/ |

Master paket içinde ilgili sanatçıyı düzenlersen `exports/SANATCI` altındaki
bağımsız kopyayı da güncelle. Ayrı bir proje yayına alındığında o projenin GitHub
deposu ana kaynak olmalıdır. Mevcut exports klasörünün üzerine yeniden dışa aktarma yapma.

Kaydetmek tek başına canlı siteyi değiştirmez; değişiklik derlenip yayımlanmalıdır.
Bu pakette web tabanlı yönetim paneli veya otomatik sosyal medya içerik aktarımı yoktur.

## Yayın durumu

Bu dosya hazırlanırken altı yeni site yayımlanmamıştır.
Kullanıcı tarafından verilen alan adları: korneyyeva.com, johnjenna.com,
erenneva.com, sahinsara.com, bestguysh2o.com. Edgar'ın alan adı bekleniyor.
Şarkı, fotoğraf veya biyografi olmaması temel siteyi engellemez.
Yayın için hedef adres, görünüm/dil onayı ve yayın hesabına erişim gerekir.
Masaüstü/mobil görsel kontrolü henüz tamamlanmamıştır.
