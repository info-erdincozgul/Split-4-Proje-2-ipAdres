# IP Adres Bilgileri Sorgulama Projesi
## Proje Hakkında
Bu proje, kullanıcının IP adresini alıp bu adresle ilgili coğrafi ve teknik bilgileri (ülke, şehir, enlem, boylam, ISP vb.) bir API üzerinden sorgulayan ve elde edilen verileri dinamik olarak bir kart (card) içinde gösteren basit bir web uygulamasıdır.

Projenin ana amacı, asenkron JavaScript ve DOM manipülasyonu becerilerini kullanarak aşağıdaki görevleri gerçekleştirmektir:
* Kullanıcının IP adresini asenkron bir API çağrısı ile almak.
* Alınan IP adresiyle başka bir API'ye sorgu atarak detaylı coğrafi verilere ulaşmak.
* Elde edilen verileri, JavaScript DOM metotları ile HTML'de dinamik olarak oluşturulan bir bileşen (card) içine yerleştirmek.
* Oluşturulan bu bileşeni web sayfasına eklemek.
Bu proje, gerçek dünya projelerinde sıkça karşılaşılan, harici veri kaynaklarıyla etkileşime girme ve bu verileri kullanıcıya sunma senaryosuna güzel bir örnektir.
## Proje Yapısı
Proje aşağıdaki dosyalardan oluşmaktadır:
* index.html: Sayfanın temel yapısını ve IP bilgilerinin yerleştirileceği boş bir alanı içerir.
* index.css: Kartın ve genel sayfanın stilini belirleyen CSS dosyası.
* index.js: IP adresini ve coğrafi verileri almak, kart bileşenini oluşturmak ve sayfaya eklemek için gerekli tüm JavaScript kodunu barındırır. Proje, API çağrıları için Axios kütüphanesini kullanır.
## Nasıl Çalıştırılır?
Bu projeyi çalıştırmak için Visual Studio Code (VS Code) ve Live Server uzantısını kullanmanız en pratik yöntemdir.
1. VS Code'u açın ve Live Server uzantısının yüklü olduğundan emin olun.
2. Proje klasörünü VS Code'da açın.
3. index.html dosyasına sağ tıklayıp "Open with Live Server" seçeneğini seçin.
Bu adımların ardından tarayıcınız otomatik olarak açılacak ve sayfa yüklendiğinde, JavaScript kodunuz çalışarak IP bilgilerinizi alıp ekranda bir kart halinde gösterecektir.
## Kazanımlar
Bu proje, aşağıdaki ileri düzey JavaScript ve web geliştirme konularında pratik yapmanızı sağlar:
* Asenkron JavaScript (async/await, Promise): Harici API'lerle nasıl etkileşime girileceğini ve verilerin nasıl bekleneceğini anlama.
* API Entegrasyonu (Axios): HTTP istekleri (GET) göndermek ve gelen yanıtları işlemek için bir kütüphane kullanma.
* DOM Manipülasyonu: createElement, appendChild, textContent gibi metotlarla HTML içeriğini tamamen JavaScript üzerinden dinamik olarak oluşturma.
* Modüler Kod Yapısı: Kodun farklı görevleri yerine getiren ayrı fonksiyonlara (ipAdresimiAl, getData, cardOlustur) bölünerek daha düzenli hale getirilmesi.
* Dış Kaynak Kullanımı: Bayrak görselleri gibi harici kaynakları dinamik olarak URL'lerle birleştirerek kullanma.