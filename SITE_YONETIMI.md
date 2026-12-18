# Site yönetimi

Bu sayfayı yer imlerine ekle. Bütün sitelerin içerik formları burada.

## Yeni şarkı veya video ekle

1. Aşağıda ilgili sanatçının **İçerik formunu aç** bağlantısına bas.
2. Sağdaki **Run workflow** düğmesine bas; dalı **main** bırak.
3. **operation: add** seç; YouTube bağlantısını, başlığı, sanatçıyı ve süreyi gir.
4. Yeni kaydın kapağı boş bırakılırsa YouTube'da bulunan en yüksek çözünürlüklü kapak kullanılır. Tarih isteğe bağlıdır; bilinmiyorsa boş bırak.
5. **Yalnızca kontrol et** kapalıyken **Run workflow** düğmesine bas. Önce kontroller ve derleme yapılır, ardından kayıt GitHub'a kaydedilir ve Vercel yayını beklenir.
6. İşlemin içindeki özet **Yayın tamamlandı** dediğinde siteyi aç. Yeşil simgeyi veya başarılı yayın özetini görmeden yayımlandığını varsayma.

Yeni kayıt ilgili sitenin en üstünde görünür. Diğer sanatçıların kataloglarına eklenmez. Müzik sitelerinde Shorts yerine tam şarkı bağlantısını kullan; Edgar'da Shorts da kabul edilir.

| Sanatçı | Ekle / düzelt | Canlı site |
|---|---|---|
| Samir & Leyla | [İçerik formunu aç](https://github.com/fbfeyzi-beep/samir-leyla-website/actions/workflows/icerik-yonetimi.yml) | [Siteyi aç](https://samirleyla.com/az) |
| Korney & Eva | [İçerik formunu aç](https://github.com/fbfeyzi-beep/korney-yeva-website/actions/workflows/icerik-yonetimi.yml) | [Siteyi aç](https://korneyyeva.com/uk) |
| BestGuys-H2O | [İçerik formunu aç](https://github.com/fbfeyzi-beep/bestguys-h2o-website/actions/workflows/icerik-yonetimi.yml) | [Siteyi aç](https://bestguysh2o.com/tr) |
| John & Jenna | [İçerik formunu aç](https://github.com/fbfeyzi-beep/john-jenna-website/actions/workflows/icerik-yonetimi.yml) | [Siteyi aç](https://johnjenna.com/en) |
| Edgar | [İçerik formunu aç](https://github.com/fbfeyzi-beep/edgar-website/actions/workflows/icerik-yonetimi.yml) | [Siteyi aç](https://edgariseating.com/en) |
| Adem & Meryem | [İçerik formunu aç](https://github.com/fbfeyzi-beep/adem-meryem-website/actions/workflows/icerik-yonetimi.yml) | [Siteyi aç](https://ademmeryem.com/tr/) |

## Mevcut kaydı düzelt

Aynı formda **operation: update** seç ve mevcut videonun YouTube bağlantısını gir. Başlık, sanatçı ve süreyi doldur. Boş kapak ve tarih alanları mevcut değerleri korur; orijinal kapaklar değiştirilmez. Şarkı sırası korunur. **add** ile aynı video ikinci kez eklenmez.

Özel kapak için orijinal dosyayı bana gönder; doğru sanatçıya boyutunu ve kalitesini değiştirmeden yerleştirelim. Hazır yüklenmiş bir kapağın `/images/...` yolu da forma yazılabilir. Adem & Meryem şimdilik kapağı doğrudan ilgili YouTube videosundan alır.

## Diğer site değişiklikleri

Bana sanatçı adını ve istediğin değişikliği söyle. İlgili depodaki `main` dalına kaydedilen değişiklik Vercel'de otomatik yayımlanır. ZIP, tekrar proje kurma veya DNS değiştirme gerekmez. Her sitenin tasarımı, fotoğrafları ve alan adı kendi deposunda kalır.

İstersen form doldurmadan bana **sanatçı + şarkı adı + YouTube bağlantısı + süre** gönder; aynı sistemi kullanarak ben ekleyebilirim. Şarkı yayınlama işlemi form ile başlatılır; YouTube kanalını arka planda tarayan otomatik bir zamanlama kurulmadı.

## Hata olursa

Kırmızı işaretli işlemi aç, hata metnini bana gönder. Yanlış bağlantı, sanatçı, süre, tarih veya yinelenen video kayıt öncesinde durdurulur. Aynı anda başka değişiklik yapılmışsa zorla üzerine yazılmaz. Vercel başarısız veya gecikmişse tekrar **add** çalıştırma; önce ilgili yayını kontrol edelim. Her değişiklik GitHub geçmişinde saklanır; gerekirse ilgili değişikliği geri alıp yeniden yayımlayabiliriz.

Form için GitHub hesabına giriş ve depoda yazma yetkisi gerekir. Ek API anahtarı veya ayrı şifre gerekmez. GitHub Actions ve Vercel hesaplarının mevcut kullanım kotaları geçerlidir.
