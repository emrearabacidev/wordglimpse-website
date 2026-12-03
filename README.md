# WordGlimpse — Resmî Web Sitesi (`wordglimpse-website`)

Bu depo, **WordGlimpse (`0.2.0`)** iOS uygulamasının GitHub Pages üzerinde ücretsiz barındırılacak statik web sitesi için hazırlanmıştır.

- Ana uygulama deposu (`WordGlimpseV2`) **PRIVATE** olarak ayrı tutulur; bu klasör yalnızca halka açık (Public) web sitesi dosyalarını içerir.
- Sıfır harici font, sıfır CDN, sıfır üçüncü taraf kütüphane, sıfır analitik/çerez/takip kodu içerir.
- Tüm dahili bağlantılar görelidir (`./privacy.html`, `./support.html`, `./kvkk.html`, `./assets/style.css`); özel alan adı satın almadan hem kök dizinde hem GitHub Pages proje yolu altında sorunsuz çalışır.

## Dosya Yapısı

```text
wordglimpse-website/
├── .nojekyll
├── index.html          # Ana sayfa (marka kimliği, kısa tanıtım, bağlantılar)
├── privacy.html        # Gizlilik Politikası (TR) + KVKK erişimi
├── kvkk.html           # 6698 sayılı KVKK Aydınlatma Metni (TR)
├── support.html        # Destek ve Hata Bildirimi (socialappdevelop@protonmail.com)
├── README.md           # Bu kılavuz
└── assets/
    ├── style.css       # WordGlimpse marka renkleriyle uyumlu Açık/Koyu tema stilleri
    └── support.js      # Yalnızca istemci içi kopyalama ve mailto: taslak yardımcısı
```

## Yayın Öncesi İç Kontrol Listesi (Henüz Kesinleşmemiş ve Hukuki Değerlendirme Bekleyen Maddeler)

Aşağıdaki bilgiler kullanıcı kararlarına göre güncellenmiştir:
- [x] Geliştirici / Veri Sorumlusu adı: **Emre Arabacı** (bireysel geliştirici)
- [x] Destek ve iletişim e-postası: **`socialappdevelop@protonmail.com`** (yalnızca geliştirici tarafından okunur; hukuken zorunlu durumlar hariç paylaşılmaz)
- [x] Destek e-postalarının saklama amacı (talep yanıtı/takibi ve olası uyuşmazlık yönetimi) ve süresiz saklama olmaksızın ilgili hukuki yükümlülük/zamanaşımı süresi sonunda silme/imha açıklaması
- [x] `support.html` üzerinde hassas veri paylaşılmaması için görünür gizlilik uyarısı

Aşağıdaki maddeler **henüz kesinleşmemiştir** ve canlı App Store yayını öncesinde tamamlanmalıdır (tahminle doldurulmamıştır):
- [ ] **Son güncelleme / yürürlük tarihi:** `privacy.html` içindeki `[Yayın Tarihinde Eklenecek]` alanı gerçek yayın tarihiyle doldurulmalıdır.
- [ ] **Canlı HTTPS gizlilik politikası URL'si:** GitHub Pages etkinleştirildikten sonra `privacy.html` içindeki `[Canlı HTTPS URL — Yayın Sonrası Eklenecek]` alanı gerçek HTTPS adresiyle güncellenmelidir.
- [ ] **Tebligat adresi ve KVKK başvuru usulünün hukuki uygunluğu:** Ev adresi/özel adres hiçbir sayfada yayımlanmamıştır ve KEP adresi bulunmadığı için eklenmemiştir. Bireysel geliştirici açısından *Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ* uyarınca adres/başvuru kanalının hukuken nasıl kurgulanması gerektiği bir hukukçu tarafından değerlendirilmelidir *(hukuken çözülmüş sayılmamalıdır)*.
- [ ] **Proton Mail yurt dışı aktarım değerlendirmesi (KVKK m. 9):** `socialappdevelop@protonmail.com` adresinin yurt dışı (İsviçre) sunucu altyapısı kullanması nedeniyle, gönüllü destek e-postaları bakımından KVKK m. 9 kapsamındaki yurt dışına aktarım yükümlülükleri hukukçu tarafından değerlendirilmelidir.
- [ ] **Genel KVKK ve Gizlilik metni hukukçu son incelemesi:** `privacy.html` ve `kvkk.html` metinleri App Store yayını öncesi uzman hukukçu onayından geçirilmelidir.

## GitHub Pages ile Ücretsiz Yayınlama Adımları

1. **Yeni Public Depo Oluşturun:**
   - GitHub hesabınızda **New repository** seçin.
   - Depo adını `wordglimpse-website` yapın.
   - Görünürlüğü **Public** seçin *(GitHub Free planında GitHub Pages için Public depo gerekir; `WordGlimpseV2` uygulamanız Private kalmaya devam eder)*.
   - README / .gitignore eklemeden boş depo oluşturun.

2. **Bu Klasörü Yeni Depoya Gönderin:**
   PowerShell veya terminalde `wordglimpse-website` klasörünün içine girin ve aşağıdaki komutları çalıştırın (`<KULLANICI_ADINIZ>` yerine GitHub kullanıcı adınızı yazın):

   ```powershell
   cd c:\Users\emred\Desktop\wordglimpse-website
   git init -b main
   git add .
   git commit -m "Initial WordGlimpse website for GitHub Pages"
   git remote add origin https://github.com/<KULLANICI_ADINIZ>/wordglimpse-website.git
   git push -u origin main
   ```

3. **GitHub Pages'i Etkinleştirin:**
   - GitHub'da `wordglimpse-website` deposuna gidin.
   - **Settings → Pages** sekmesini açın.
   - **Build and deployment → Source** altında **Deploy from a branch** seçin.
   - **Branch** olarak `main` ve klasör olarak **`/ (root)`** seçip **Save** düğmesine tıklayın.
   - 1–3 dakika içinde GitHub üst kısımda canlı HTTPS adresinizi gösterecektir. **Enforce HTTPS** seçeneğinin açık olduğunu doğrulayın.

4. **Oluşacak Ücretsiz Canlı URL'ler:**
   - Ana Sayfa: `https://<KULLANICI_ADINIZ>.github.io/wordglimpse-website/`
   - Gizlilik Politikası (App Store Connect *Privacy Policy URL*): `https://<KULLANICI_ADINIZ>.github.io/wordglimpse-website/privacy.html`
   - Destek (App Store Connect *Support URL*): `https://<KULLANICI_ADINIZ>.github.io/wordglimpse-website/support.html`
   - KVKK Aydınlatma Metni: `https://<KULLANICI_ADINIZ>.github.io/wordglimpse-website/kvkk.html`

> *(İsteğe bağlı not: Eğer depo adını doğrudan `<KULLANICI_ADINIZ>.github.io` olarak oluşturursanız, site alt yol olmadan doğrudan `https://<KULLANICI_ADINIZ>.github.io/`, `/privacy.html`, `/support.html` ve `/kvkk.html` adreslerinden yayınlanır.)*
