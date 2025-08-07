# YKS Çalışma Uygulaması – Tek Sayfa Tanıtım Sitesi

Bu depo, 9–12. sınıf öğrencileri, veliler ve rehber öğretmenler için tasarlanmış bir YKS çalışma web uygulamasının framework’süz (vanilla) tanıtım sayfasını içerir. GitHub Pages veya Netlify ile kolayca dağıtılabilir.

Canlı önizleme için bu projeyi kendi alanınıza veya GitHub Pages/Netlify ortamınıza kurmanız gerekir.

Özellikler
- Framework yok: Sadece HTML, CSS ve minimal JS
- Yüksek Lighthouse skorları hedeflenmiştir (90+: Performans, Erişilebilirlik, En İyi Uygulamalar, SEO)
- 320px–1440px+ aralığında tamamen duyarlı
- Klavye ile erişilebilir, ekran okuyucu dostu bileşenler
- Temel SEO: meta etiketler, Open Graph, Twitter Cards, sitemap, robots.txt, structured data (JSON-LD)
- Temel analiz: Plausible ile hafif izleme (alan adını güncelleyince aktif olur)

Dizin Yapısı
- index.html: Ana sayfa
- css/styles.css: Stiller
- js/main.js: Menü ve ufak etkileşimler
- assets/: Yer tutucu görseller ve ikonlar
- manifest.webmanifest: PWA meta (yalın)
- robots.txt, sitemap.xml: SEO yardımcıları
- netlify.toml: Güvenlik başlıkları ve önbellekleme (Netlify için isteğe bağlı)

Hız ve Performans İpuçları
- Sistem yazı tipi yığını kullanılır (harici font yok)
- Küçük ve optimize görseller (placeholder)
- Defer edilmiş küçük JS, lazy-loaded görseller
- İlk içerik dolumu (FCP) yavaş 4G’de 2 sn altını hedefler

Kurulum
1) Bu depoyu klonlayın veya ZIP olarak indirin.

2) Yerel geliştirme (isteğe bağlı):
   - Basit bir HTTP sunucu kullanın (ör. Python):
     python3 -m http.server 8080
   - Ardından http://localhost:8080 adresini ziyaret edin.

3) İçerik ve Görselleri Güncelleyin:
   - Türkçe metinleri index.html içinde bulabilirsiniz. “Yer tutucu” (placeholder) görseller assets/ klasöründedir. Kendi logonuz/hero görsellerinizle değiştirin.
   - Open Graph/Twitter görselleri için assets/og-image.png dosyasını değiştirin.
   - manifest.webmanifest içinde name/short_name ve renkleri markanıza göre güncelleyin.
   - Analytics (opsiyonel ama önerilir): index.html içinde Plausible satırında data-domain="sizin-alan-adiniz.com" değerini gerçek alan adınızla değiştirin.

Dağıtım
- GitHub Pages:
  1) Depoyu GitHub’a gönderin.
  2) Settings → Pages → Build and deployment: Deploy from a branch → Branch: main/(root) → Save.
  3) https://kullaniciadiniz.github.io/depo-adi/ adresinden yayında olur.

- Netlify:
  1) Netlify hesabınızda New site from Git → GitHub reposunu seçin.
  2) Build komutu boş, Publish directory: ./
  3) Deploy’a tıklayın. netlify.app alanı altında HTTPS ile yayınlanır.

Lighthouse ve Erişilebilirlik Kontrolü
- Chrome DevTools → Lighthouse → 
  - Mode: Navigation
  - Device: Mobile
  - Simulated throttling: Simulated slow 4G
  - Tüm kategorileri seçin ve rapor oluşturun.
- 90+ skorları hedeflenir. İsim/marka ve görsellerinizi ekledikten sonra tekrar test ederek boyutları optimize edin.

Etkileşimler ve Klavye Erişilebilirliği
- Skip link (içeriğe atla) mevcuttur.
- Mobil menü butonu aria-* öznitelikleri ile kontrol edilebilir, ESC ile kapanır.
- Form alanları ve butonlar klavye ile gezilebilir, odak stilleri görünürdür.

SEO
- Başlık ve meta description Türkçe’dir.
- Canonical link, Open Graph ve Twitter meta etiketleri eklenmiştir.
- sitemap.xml ve robots.txt hazır.
- JSON-LD structured data (SoftwareApplication ve Organization) ekli.

Gizlilik ve Analiz
- Varsayılan olarak Plausible kullanımı için ufak bir script yer alır. data-domain değerini değiştirmezseniz çalışmaz. Aktifleştirmek için alan adınızı yazın.
- Gizlilik politikası eklemek istiyorsanız index.html’de footer’daki linki kendi sayfanıza yönlendirin.

Yerelleştirme
- Sayfa dili tr olarak ayarlanmıştır (html lang="tr").

Kod Stili
- 2 boşluk girinti, UTF-8, LF satır sonu
- Semantik HTML tercih edin, gerekli yerlerde ARIA kullanın
- JS tarafında progressive enhancement yaklaşımı
- Stiller için BEM benzeri sade sınıf isimleri, aşırı özgül kuraldan kaçının
- Varsayılan editör ayarları için .editorconfig dosyasına bakın

Lisans
- Bu örnek proje MIT lisansıyla paylaşılabilir. İsterseniz LICENSE dosyası ekleyin.

Sorular
- Herhangi bir sorun veya öneriniz varsa bir issue açabilir veya doğrudan düzenleyebilirsiniz.

