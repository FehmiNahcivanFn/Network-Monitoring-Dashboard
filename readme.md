# 🌐 Network Monitoring Dashboard (JS Fundamentals)

Bu proje, JavaScript'in temel yapı taşlarını ve asenkron veri akışlarını (Fetch API) öğrenmek amacıyla geliştirilmiş interaktif bir ağ izleme simülasyonudur. Herhangi bir kütüphane (React vb.) kullanılmadan, tamamen "Vanilla JS" (Saf JavaScript) ile sıfırdan kodlanmıştır.

## 🚀 Projenin Amacı
Bu panel devasa bir ağ mimarisi olmak iddiasında değildir. Amacı; modern web geliştirme süreçlerinin ve sistem yönetimi arayüzlerinin arkasında yatan temel kodlama mantığını kavramak için bir antrenman sahası oluşturmaktır. Özellikle sistem ve ağ yönetimi alanındaki hedeflerime ulaşırken, veri yönetimi becerilerimi güçlendirmek için kodladığım bir temel projedir.

## 🧠 Bu Projede Uygulanan Temel Konseptler
Bu projeyi geliştirirken aşağıdaki modern JavaScript yetenekleri aktif olarak kullanılmış ve pekiştirilmiştir:

*   **DOM Manipülasyonu:** JS ile HTML elemanlarına müdahale etme ve dinamik olarak ekrana (terminal arayüzüne) veri yazdırma.
*   **Olay Dinleyicileri (Event Listeners):** Kullanıcı etkileşimlerini yakalayıp fonksiyon tetikleme.
*   **Modern Dizi Metotları:** Bir ağ cihazları listesi üzerinde `map()` kullanarak ekrana çizim yapma ve `filter()` kullanarak çöken sistemleri süzme / ağdan cihaz silme işlemleri.
*   **CRUD Mantığı:** Sisteme dinamik olarak yeni cihaz (IP) ekleme ve sistemden cihaz düşürme operasyonları.
*   **Asenkron Programlama (Fetch API):** `async/await` yapıları kullanılarak dış bir sunucudan (JSONPlaceholder API) sahte sistem logları çekme ve hata yakalama.

## 🛠️ Kullanılan Teknolojiler
*   HTML5
*   CSS3 (Özel Siyah/Yeşil Terminal Teması)
*   Vanilla JavaScript (ES6+)

## 💻 Kurulum ve Kullanım
Sistemi denemek için ekstra bir kuruluma gerek yoktur:
1. Projeyi bilgisayarınıza indirin.
2. `index.html` dosyasını herhangi bir tarayıcıda açın.
3. Arayüz üzerinden cihazları süzebilir, yeni cihaz ekleyip silebilir veya "Merkezden Log Çek" butonu ile asenkron veri akışını test edebilirsiniz.