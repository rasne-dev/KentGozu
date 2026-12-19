# 👁️ KentGözü

> **Vatandaş Odaklı Kentsel Sorun, Yol Bozukluğu ve Aksaklık Bildirim Platformu**  
> *Sivil katılımı artıran, konuma ve yetki alanına göre doğru kamu kurumuna (Karayolları, büyükşehir ve ilçe belediyeleri, su idareleri, elektrik şirketleri) otomatik taslak hazırlayan açık kaynaklı web uygulaması.*

[![Canlı Uygulama](https://img.shields.io/badge/Canl%C4%B1%20Site-KentG%C3%B6z%C3%BC-blue?style=flat-square)](https://rasne-dev.github.io/KentGozu/)
[![Lisans: GPL-3.0](https://img.shields.io/badge/Lisans-GPL--3.0-blue.svg?style=flat-square)](LICENSE)

---

## 🚀 Projenin Amacı ve İşleyişi

Vatandaşların sokakta karşılaştığı **yol çukurları, bozuk kaldırımlar, açık mazgallar, devrilmiş tabelalar veya yanmayan sokak lambaları** gibi sorunları hızlıca ilgili resmi makamlara iletmesini sağlar.

1. **Sorun Türünü Seçin:** Yol çukuru, kaldırım hasarı, mazgal, tabela, aydınlatma direği vb.
2. **Konum Belirleme:** Tek tıkla GPS koordinatları alınır veya sokak/mahalle aramasıyla harita üzerinde nokta seçilir; OpenStreetMap ile mahalle, cadde ve ilçe otomatik tespit edilir.
3. **Akıllı Yetki Eşleştirme:**
   * **Otoyol / Devlet Yolu / Çevre Yolu:** ➡️ **Karayolları Genel Müdürlüğü (159)**
   * **Ana Cadde / Bulvar / Meydan:** ➡️ **Büyükşehir Belediyesi (153)**
   * **Mahalle İçi / Ara Sokak:** ➡️ **İlçe Belediyesi Fen İşleri / Çözüm Merkezi**
   * **Mazgal / Rögar / Su Altyapısı:** ➡️ **İlin su idaresi (İSKİ, ASKİ, İZSU, BUSKİ, İSU, SASKİ, TESKİ, ASAT – 185)**
   * **Sokak Lambası / Elektrik:** ➡️ **Bölgenin elektrik dağıtım şirketi (186)**
4. **Fotoğraf Ekleme:** Cihaz kamerasıyla çekilir veya galeriden eklenir.
5. **Hazır Resmi Başvuru:** Resmi formatta hazırlanan dilekçe tek tıkla e-posta istemcinize aktarılır; yalnızca kontrol edip göndermeniz yeterlidir.

---

## 🏛️ Desteklenen İller

**İstanbul, Ankara, İzmir, Bursa, Kocaeli, Sakarya, Tekirdağ ve Antalya.** Her il için büyükşehir belediyesi, su idaresi, elektrik dağıtım şirketi, Karayolları ve toplam 169 ilçe belediyesi tanımlıdır. Konumdan il ve ilçe otomatik bulunur.

---

## 🇬🇧 English

KentGözü is an open-source civic reporting app for Turkish cities. Pick an issue (pothole, broken drain, street light…), set the location by GPS, map or address search, and the app matches the responsible authority (district or metropolitan municipality, water utility, electricity distributor or the Highways Directorate) and prepares a formal petition email for you to send.

**Supported provinces:** İstanbul, Ankara, İzmir, Bursa, Kocaeli, Sakarya, Tekirdağ and Antalya.

---

## 📄 Lisans

Bu proje [GNU General Public License v3.0 (GPL-3.0)](LICENSE) ile lisanslanmıştır.
