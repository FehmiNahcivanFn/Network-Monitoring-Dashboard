// 1. VERİTABANIMIZ (Diziler ve Nesneler)
        let agCihazlari = [
            { id: "Cisco-Router-Core", ip: "192.168.1.1", durum: "aktif", ping: "2ms" },
            { id: "Veritabani-Sunucusu", ip: "10.0.0.50", durum: "pasif", ping: "Bağlantı Koptu" },
            { id: "Web-Sunucu-01", ip: "10.0.0.51", durum: "aktif", ping: "12ms" },
            { id: "Kali-Pentest-Makinesi", ip: "192.168.1.100", durum: "aktif", ping: "1ms" },
            { id: "Yedek-Depolama", ip: "10.0.0.99", durum: "pasif", ping: "Zaman Aşımı" }
        ];

        // 2. DOM SEÇİMİ
        const panel = document.getElementById("panel");
        const btnTum = document.getElementById("btnTum");
        const btnKritik = document.getElementById("btnKritik");
        const btnLog = document.getElementById("btnLog");

        // 3. EKRANA ÇİZME MOTORU (Map Kullanımı)
        function ekranaBas(liste) {
            panel.innerHTML = ""; // Önce ekranı bir temizle (üst üste binmesin)
            
            // Listenin içindeki her bir cihazı dön ve HTML'e çevir
            liste.map(cihaz => {
                
                // Eğer cihaz pasifse, HTML kartına 'cokus' CSS sınıfını ekle (If/Else mantığı)
                let cssSinifi = "";
                if (cihaz.durum === "pasif") {
                    cssSinifi = "cokus";
                }

                // Kartı oluştur ve panele ekle
                panel.innerHTML += `
                    <div class="cihaz-karti ${cssSinifi}">
                        <h3>${cihaz.id}</h3>
                        <p><strong>IP:</strong> ${cihaz.ip}</p>
                        <p><strong>Ping:</strong> ${cihaz.ping}</p>
                        <p><strong>Durum:</strong> ${cihaz.durum.toUpperCase()}</p>
                        <button onclick="cihazSil('${cihaz.id}')">Ağdan Düşür</button>
                    </div>
                `;
            });
        }

        //Yeni cihaz ekleme fonksiyonu
        let newCihaz = document.getElementById("yeniCihaz");
        let newCihazEkle = document.getElementById("btnEkle");

        newCihazEkle.addEventListener("click", function() {
           let yenicihaz = newCihaz.value;
            agCihazlari.push({ id: yenicihaz , ip : "Bilinmiyor" , durum : "aktif" , ping : "Taranmadı" });
            ekranaBas(agCihazlari);
            newCihaz.value = ""; // Input'u temizle
        });
        

        // 4. BUTON OLAYLARI (Event Listeners)
        
        // "Tüm Ağı Göster" Butonu
        btnTum.addEventListener("click", function() {
            ekranaBas(agCihazlari); // Bütün listeyi motora yolla
        });

        // "Sadece Çökenleri Süz" Butonu (Filter Kullanımı)
        btnKritik.addEventListener("click", function() {
            // Sadece durumu 'pasif' olanları filtrele ve yeni bir liste yap
            const sadeceCokenler = agCihazlari.filter(cihaz => cihaz.durum === "pasif");
            
            ekranaBas(sadeceCokenler); // Bu yeni kısa listeyi motora yolla
        });

        // Sistem ilk açıldığında boş kalmasın, tüm cihazları göstersin
        ekranaBas(agCihazlari);


        function cihazSil(hedefId) {
             agCihazlari =agCihazlari.filter(cihaz => cihaz.id !== hedefId);
             ekranaBas(agCihazlari);
        }

        let logPanel = document.getElementById("logPaneli");
         btnLog.addEventListener("click", async function() {
            logPanel.innerHTML = "Merkez sunucuya bağlanıyor...";
            const veriÇek = await fetch("https://jsonplaceholder.typicode.com/posts/1");
            let temizVeri = await veriÇek.json();
            logPanel.innerHTML = temizVeri.title;
         });
