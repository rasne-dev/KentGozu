# KentGözü - Google Play Store Mağaza Girişi Metinleri & Rehberi

Bu dokümandaki metinleri Google Play Console'daki **Ana Mağaza Girişi (Main Store Listing)** bölümüne doğrudan kopyalayıp yapıştırabilirsiniz.

---

## 1. Uygulama Adı (App Name)
> *Google Play sınırı: En fazla 30 karakter*

```text
KentGözü - Kentsel Bildirim
```

---

## 2. Kısa Açıklama (Short Description)
> *Google Play sınırı: En fazla 80 karakter*

```text
Çukur, yol ve kentsel aksaklıkları fotoğraflayıp resmi kurumlara bildirin.
```

---

## 3. Tam Açıklama (Full Description)
> *Google Play sınırı: En fazla 4000 karakter*

> [!TIP]
> **Metinler Neden Paragraf Gibi Birleşiyor?**
> Google Play Console'un metin editörü web tabanlıdır ve standart tarayıcı mantığıyla tek satır boşluklarını (`\n`) yok sayıp kelimeleri tek bir uzun paragrafa birleştirir.
> 
> **Çözüm:** Google Play Console metin kutusu resmi olarak HTML etiketlerini (`<b>`, `<br>`, `<i>`) destekler. Aşağıdaki **1. Seçenek (HTML Etiketli)** metni doğrudan kopyalayıp Console'a yapıştırdığınızda satırlar **asla birbirine girmez**, başlıklar kalın (`<b>`) çıkar ve kusursuz alt alta listelenir.

### Seçenek 1: HTML Formatı (Önerilen - Garantili Alt Alta Görünüm)
*Bu kutunun içindeki metni olduğu gibi kopyalayıp Google Play Console "Tam Açıklama" kutusuna yapıştırın. Google Play Console etiketleri otomatik işler.*

```html
Şehrinizdeki yol çukurlarını, kırık kaldırımları veya sokak lambası arızalarını kime bildireceğinizi düşünmeyin!
<br><br>
KentGözü; İstanbul, Ankara, İzmir, Bursa, Kocaeli, Sakarya, Tekirdağ ve Antalya'daki kentsel aksaklıkları tespit edip saniyeler içinde yetkili kamu kurumuna resmi başvuru yapmanızı sağlayan bağımsız ve açık kaynaklı bir sivil katılım platformudur.
<br><br>
<b>🎯 BELEDİYE İLETİŞİM BİLGİSİ ARAMAYA SON</b>
<br>
Sokağınızdaki bir çukuru bildirmek için belediye web sitelerinde iletişim adresi veya e-posta aramakla vakit kaybetmeyin.
<br><br>
KentGözü; bulunduğunuz konuma ve sorunun kategorisine göre doğru muhatabı (ilçe ve büyükşehir belediyeleri, Karayolları, su idaresi, elektrik dağıtım şirketi) saniyeler içinde otomatik olarak eşleştirir.
<br><br>
<b>✉️ TEK TIKLA HAZIR RESMİ E-POSTA TASLAĞI</b>
<br>
Karmaşık dilekçe formatlarıyla uğraşmanıza gerek yok.
<br><br>
GPS ile tespit edilen açık adresiniz, konum koordinatlarınız, çektiğiniz hasar fotoğrafları ve Anayasa'nın 74. Maddesi'ne dayanan resmi başvuru metniniz tek dokunuşla e-posta uygulamanıza aktarılır. Size yalnızca "Gönder" butonuna basmak kalır.
<br><br>
<b>⚡ RESMİ KAYIT VE HIZLI ÇÖZÜM</b>
<br>
Başvurunuz doğrudan ilgili kamu kurumunun resmi kurumsal e-posta adresine iletildiği için sistemde anında resmi kayıt altına alınır.
<br><br>
3071 Sayılı Dilekçe Hakkı Kanunu gereğince kamu idareleri başvurulara en geç 30 gün içinde gerekçeli resmi yanıt vermekle yükümlüdür.
<br><br>
<b>🌟 ÖNE ÇIKAN ÖZELLİKLER:</b>
<br>
• Akıllı Yetkili Eşleme: Ara sokaklar ilçe belediyelerine, ana caddeler büyükşehir belediyesine, otoyollar Karayolları'na, su ve kanalizasyon ilin su idaresine, aydınlatma bölgenin elektrik dağıtım şirketine otomatik yönlendirilir. Asıl yetkili kurum alıcı, diğerleri bilgi (CC) olarak eklenir.
<br><br>
• GPS ve Harita Desteği: Bulunduğunuz yeri anında tespit edin veya harita üzerinden nokta atışı adres belirleyin.
<br><br>
• Fotoğraflı Kanıt: Sorunun fotoğrafını galerinizden seçin veya kameranızla çekip başvuruya ekleyin.
<br><br>
• Kurum Rehberi: 8 büyükşehirdeki 169 ilçe belediyesi ve altyapı kurumlarının güncel iletişim, adres ve santral bilgilerine tek dokunuşla ulaşın.
<br><br>
• İnteraktif Kullanım Rehberi (Nasıl Çalışır?): Uygulamanın amacını ve adımlarını anlatan rehber turu.
<br><br>
• Karanlık Tema Desteği: Gece kullanımında gözü yormayan modern arayüz tasarımı.
<br><br>
<b>🔒 SIFIR SUNUCU DEPOLAMASI & GİZLİLİK GÜVENCESİ:</b>
<br>
KentGözü kullanıcı gizliliğine tam saygı duyar.
<br><br>
Fotoğraflarınız, konumunuz veya iletişim bilgileriniz hiçbir merkezi sunucuda depolanmaz, işlenmez ve paylaşılmaz. Tüm işlemler tamamen kendi cihazınızda gerçekleşir ve e-posta doğrudan kendi kişisel e-posta hesabınızdan gönderilir.
<br><br>
<b>📋 BİLDİREBİLECEĞİNİZ AKSAKLIK KATEGORİLERİ:</b>
<br>
• Tehlikeli Asfalt Çukurları ve Yol Bozuklukları
<br>
• Kırık, Çökmüş veya İşgal Edilmiş Kaldırımlar
<br>
• Yanmayan Sokak Lambaları ve Aydınlatma Arızaları
<br>
• Su Borusu Patlakları, Kanalizasyon ve Mazgal Sorunları
<br>
• Ağaç Devrilmesi, Budama ve Park Bakım Talepleri
<br>
• Çöp Yığınları ve Çevre Temizliği İhtiyaçları
<br>
• Trafik Sinyalizasyon ve Tabela Hasarları
<br>
• Sokak Hayvanları ve Veterinerlik İhtiyaçları
<br><br>
<b>🏛️ RESMİ KURUM VE TEMSİL FERAGATNAMESİ:</b>
<br>
Bu uygulama herhangi bir resmi kamu kurumunu, bakanlığı, valiliği, büyükşehir belediyelerini veya ilçe belediyelerini TEMSİL ETMEMEKTEDİR ve resmi bir devlet uygulaması değildir.
<br><br>
Uygulama; vatandaşların Anayasa'nın 74. Maddesi ve 3071 Sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun kapsamındaki anayasal haklarını kullanarak, kamuya açık resmi kurumsal e-posta adreslerine kentsel aksaklık bildirim dilekçesi hazırlamasını kolaylaştıran bağımsız bir sivil katılım aracıdır.
<br><br>
Resmi kurum kaynakları ve mevzuat:
<br>
• T.C. Mevzuat Bilgi Sistemi: https://www.mevzuat.gov.tr
<br>
• Karayolları Genel Müdürlüğü: https://www.kgm.gov.tr
<br>
• Desteklenen illerin büyükşehir belediyeleri, su idareleri, elektrik dağıtım şirketleri ve ilçe belediyelerinin resmi internet siteleri (.bel.tr, .gov.tr)
```

---

### Seçenek 2: Düz Metin Formatı (Çift Satır Boşluklu)
*Eğer HTML etiketleri olmadan yapıştırmak isterseniz aşağıdaki çift satır aralıklı metni kullanabilirsiniz:*

```text
Şehrinizdeki yol çukurlarını, kırık kaldırımları veya sokak lambası arızalarını kime bildireceğinizi düşünmeyin!

KentGözü; İstanbul, Ankara, İzmir, Bursa, Kocaeli, Sakarya, Tekirdağ ve Antalya'daki kentsel aksaklıkları tespit edip saniyeler içinde yetkili kamu kurumuna resmi başvuru yapmanızı sağlayan bağımsız ve açık kaynaklı bir sivil katılım platformudur.


🎯 BELEDİYE İLETİŞİM BİLGİSİ ARAMAYA SON

Sokağınızdaki bir çukuru bildirmek için belediye web sitelerinde iletişim adresi veya e-posta aramakla vakit kaybetmeyin.

KentGözü; bulunduğunuz konuma ve sorunun kategorisine göre doğru muhatabı (ilçe ve büyükşehir belediyeleri, Karayolları, su idaresi, elektrik dağıtım şirketi) saniyeler içinde otomatik olarak eşleştirir.


✉️ TEK TIKLA HAZIR RESMİ E-POSTA TASLAĞI

Karmaşık dilekçe formatlarıyla uğraşmanıza gerek yok.

GPS ile tespit edilen açık adresiniz, konum koordinatlarınız, çektiğiniz hasar fotoğrafları ve Anayasa'nın 74. Maddesi'ne dayanan resmi başvuru metniniz tek dokunuşla e-posta uygulamanıza aktarılır. Size yalnızca "Gönder" butonuna basmak kalır.


⚡ RESMİ KAYIT VE HIZLI ÇÖZÜM

Başvurunuz doğrudan ilgili kamu kurumunun resmi kurumsal e-posta adresine iletildiği için sistemde anında resmi kayıt altına alınır.

3071 Sayılı Dilekçe Hakkı Kanunu gereğince kamu idareleri başvurulara en geç 30 gün içinde gerekçeli resmi yanıt vermekle yükümlüdür.


🌟 ÖNE ÇIKAN ÖZELLİKLER:

• Akıllı Yetkili Eşleme: Ara sokaklar ilçe belediyelerine, ana caddeler büyükşehir belediyesine, otoyollar Karayolları'na, su ve kanalizasyon ilin su idaresine, aydınlatma bölgenin elektrik dağıtım şirketine otomatik yönlendirilir. Asıl yetkili kurum alıcı, diğerleri bilgi (CC) olarak eklenir.

• GPS ve Harita Desteği: Bulunduğunuz yeri anında tespit edin veya harita üzerinden nokta atışı adres belirleyin.

• Fotoğraflı Kanıt: Sorunun fotoğrafını galerinizden seçin veya kameranızla çekip başvuruya ekleyin.

• Kurum Rehberi: 8 büyükşehirdeki 169 ilçe belediyesi ve altyapı kurumlarının güncel iletişim, adres ve santral bilgilerine tek dokunuşla ulaşın.

• İnteraktif Kullanım Rehberi (Nasıl Çalışır?): Uygulamanın amacını ve adımlarını anlatan rehber turu.

• Karanlık Tema Desteği: Gece kullanımında gözü yormayan modern arayüz tasarımı.


🔒 SIFIR SUNUCU DEPOLAMASI & GİZLİLİK GÜVENCESİ:

KentGözü kullanıcı gizliliğine tam saygı duyar.

Fotoğraflarınız, konumunuz veya iletişim bilgileriniz hiçbir merkezi sunucuda depolanmaz, işlenmez ve paylaşılmaz. Tüm işlemler tamamen kendi cihazınızda gerçekleşir ve e-posta doğrudan kendi kişisel e-posta hesabınızdan gönderilir.


📋 BİLDİREBİLECEĞİNİZ AKSAKLIK KATEGORİLERİ:

• Tehlikeli Asfalt Çukurları ve Yol Bozuklukları

• Kırık, Çökmüş veya İşgal Edilmiş Kaldırımlar

• Yanmayan Sokak Lambaları ve Aydınlatma Arızaları

• Su Borusu Patlakları, Kanalizasyon ve Mazgal Sorunları

• Ağaç Devrilmesi, Budama ve Park Bakım Talepleri

• Çöp Yığınları ve Çevre Temizliği İhtiyaçları

• Trafik Sinyalizasyon ve Tabela Hasarları

• Sokak Hayvanları ve Veterinerlik İhtiyaçları


🏛️ RESMİ KURUM VE TEMSİL FERAGATNAMESİ:

Bu uygulama herhangi bir resmi kamu kurumunu, bakanlığı, valiliği, büyükşehir belediyelerini veya ilçe belediyelerini TEMSİL ETMEMEKTEDİR ve resmi bir devlet uygulaması değildir.

Uygulama; vatandaşların Anayasa'nın 74. Maddesi ve 3071 Sayılı Dilekçe Hakkının Kullanılmasına Dair Kanun kapsamındaki anayasal haklarını kullanarak, kamuya açık resmi kurumsal e-posta adreslerine kentsel aksaklık bildirim dilekçesi hazırlamasını kolaylaştıran bağımsız bir sivil katılım aracıdır.

Resmi kurum kaynakları ve mevzuat:
• T.C. Mevzuat Bilgi Sistemi: https://www.mevzuat.gov.tr
• Karayolları Genel Müdürlüğü: https://www.kgm.gov.tr
• Desteklenen illerin büyükşehir belediyeleri, su idareleri, elektrik dağıtım şirketleri ve ilçe belediyelerinin resmi internet siteleri (.bel.tr, .gov.tr)
```

---

## 4. Mağaza Görsel Varlıkları (Hazır Dosyalar)

Projenizin `playstore-assets/` klasöründeki dosyalar Google Play Console gereksinimlerine göre özel olarak üretilmiştir:

| Varlık Tipi | Ölçü / Format | Dosya Yolu | Google Play Console Yeri |
| :--- | :--- | :--- | :--- |
| **Uygulama Simgesi (Logo)** | 512 x 512 PNG | `playstore-assets/app-icon-512x512.png` | Ana Mağaza Girişi > Uygulama Simgesi |
| **Özellik Grafiği (Banner)** | 1024 x 500 PNG | `playstore-assets/feature-graphic-1024x500.png` | Ana Mağaza Girişi > Özellik Grafiği |
| **Ekran Görüntüsü 1 (16:9)** | 1920 x 1080 PNG | `playstore-assets/screenshot_01_sorun_bildirimi.png` | Ana Mağaza Girişi > Telefon Ekran Görüntüleri |
| **Ekran Görüntüsü 2 (16:9)** | 1920 x 1080 PNG | `playstore-assets/screenshot_02_kurum_eslesmesi.png` | Ana Mağaza Girişi > Telefon Ekran Görüntüleri |
| **Ekran Görüntüsü 3 (16:9)** | 1920 x 1080 PNG | `playstore-assets/screenshot_03_kurum_rehberi.png` | Ana Mağaza Girişi > Telefon Ekran Görüntüleri |
| **Ekran Görüntüsü 4 (16:9)** | 1920 x 1080 PNG | `playstore-assets/screenshot_04_dilekce_onizleme.png` | Ana Mağaza Girişi > Telefon Ekran Görüntüleri |
| **Ekran Görüntüsü 5 (16:9)** | 1920 x 1080 PNG | `playstore-assets/screenshot_05_kullanim_rehberi.png` | Ana Mağaza Girişi > Telefon Ekran Görüntüleri |
