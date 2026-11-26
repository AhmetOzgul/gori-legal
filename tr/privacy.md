---
layout: default
lang: tr
doc: privacy
title: Gizlilik Politikası ve Aydınlatma Metni
permalink: /tr/privacy/
updated: 2026-11-26
---

# Gizlilik Politikası ve Aydınlatma Metni

Bu metin, Gori iOS uygulamasının ("Gori", "uygulama") hangi kişisel verileri hangi amaçla ve hangi hukuki sebeple işlediğini, bu verilerin kimlere aktarıldığını ve haklarınızı açıklar. Bu metin aynı zamanda 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun ("KVKK") 10. maddesi kapsamındaki **aydınlatma metnidir** ve AB Genel Veri Koruma Tüzüğü'nün ("GDPR") 13. ve 14. maddelerinin gerektirdiği bilgileri içerir.

> **Kısaca**
> - Gori'de üyelik yoktur. Uygulamayı anonim bir hesapla kullanırsınız. Adınızı, e-posta adresinizi veya telefon numaranızı istemeyiz.
> - Gelişiminizi gösterebilmek, verilerinizi eşitlemek ve özellikleri çalıştırmak için antrenman ve vücut verilerinizi saklarız. Vücut ve fitness verileri sağlık verisidir ve yalnızca **açık rızanızla** işlenir.
> - Yapay zekâ özellikleri, cevap üretmek için gereken verileri OpenAI'a gönderir. Adınız, e-postanız veya iletişim bilgileriniz gönderilmez, çünkü bunlar bizde yoktur.
> - Reklam yok, uygulamalar veya web siteleri arası takip yok, verileriniz asla satılmaz.
> - Kullanım analitiği ve çökme raporları yalnızca izin verirseniz çalışır.
> - İlk ekranda rızanızı verene kadar uygulama, sürümünüzün hâlâ desteklenip desteklenmediğine dair anonim bir kontrol dışında bize veya herhangi bir hizmet sağlayıcıya kişisel veri göndermez ve sağlık verisi saklamaz.
> - Hesabınızı ve tüm verilerinizi istediğiniz an uygulamadan silebilirsiniz: Profil › Hesabı sil.

## 1. Veri sorumlusu

Bu metinde anlatılan verilerin **veri sorumlusu**, Türkiye Cumhuriyeti'nde yerleşik bağımsız geliştirici **Ahmet Özgül**'dür.

Adres: Hançerli Mahallesi, Atatürk Bulvarı No: 112/9, İlkadım/Samsun, Türkiye

Gizlilikle ilgili tüm konular için iletişim: **[info@getgori.com](mailto:info@getgori.com)**

## 2. Hesabınız nasıl çalışır

İlk ekranda rızanızı verdikten sonra uygulama sunucumuzda **anonim bir hesap** oluşturur. Bu hesap, uygulamanın ürettiği ve cihazınızın Anahtar Zinciri'nde (Keychain) saklanan rastgele bir cihaz tanımlayıcısına bağlıdır. Kullanıcı adı, şifre veya e-posta gerekmez.

Uygulamayı aynı cihazda silip yeniden yüklerseniz, uygulama bu tanımlayıcı sayesinde sizi mevcut hesabınıza yeniden bağlar ve verileriniz geri gelir. E-posta ile giriş olmadığı için **yeni bir cihaza geçtiğinizde verileriniz taşınmaz.**

## 3. İşlenen kişisel veriler

| Kategori | Örnekler | Kaynak |
|---|---|---|
| Hesap ve cihaz tanımlayıcıları | anonim kullanıcı kimliği, uygulamanın ürettiği cihaz tanımlayıcısı, bildirim abonelik kimliği | uygulama ve hizmet sağlayıcılarımız tarafından üretilir |
| Bağlantı ve cihaz bilgileri | IP adresi, cihaz modeli, işletim sistemi sürümü, uygulama sürümü | uygulama sunucumuza (Supabase), OneSignal'a, RevenueCat'e ve yalnızca rızayla Firebase'e bağlandığında cihazınız tarafından otomatik gönderilir |
| Rıza kayıtları | hangi rızaları ne zaman verdiğiniz veya değiştirdiğiniz, dil, gösterilen rıza metinlerinin sürümü ve parmak izi (hash), uygulama sürümü | rıza verdiğinizde veya değiştirdiğinizde uygulama |
| Profil | cinsiyet, doğum tarihi (yaşınız kullanılır), antrenman hedefi, deneyim seviyesi, birim tercihi, dil, tema | siz |
| **Sağlık ve fitness verileri** (özel nitelikli kişisel veri) | vücut ağırlığı, vücut ölçüleri (örneğin bel, yağ oranı, yağsız kütle), antrenmanlar, egzersizler, setler, tekrarlar, ağırlıklar, dinlenme ve süre, antrenman programları, notlar, günlük adım sayıları, yapay zekâya belirttiğiniz sakatlıklar veya kısıtlamalar | siz. Adım sayıları iPhone'unuzun hareket sensöründen alınır. |
| Yapay zekâ koçu içeriği | koça gönderdiğiniz mesajlar, eklediğiniz özetler (antrenman özeti, vücut ölçüleri, program, güç gelişimi, haftalık özet) ve cevaplar | siz ve yapay zekâ |
| Bildirilen koç cevapları | bir koç cevabını bildirirseniz: o cevap, ondan önceki mesajınız, seçtiğiniz sebep, isteğe bağlı notunuz ve bildirimin zamanı | siz |
| Haftalık özetler | antrenman, kilo ve adım verilerinizden hesaplanan haftalık istatistikler ve yapay zekânın yazdığı yorum | sunucumuz hesaplar |
| Bildirim verileri | bildirim izni, hatırlatma saati, saat dilimi, dil, uygulama sürümü | cihazınız ve ayarlarınız |
| Satın alma verileri | abonelik durumu, ürün, satın alma ve yenileme tarihleri, mağaza işlem kimlikleri. Kart veya ödeme bilgileriniz bize hiç ulaşmaz. | RevenueCat aracılığıyla Apple |
| Tanılama verileri (yalnızca rızayla) | çökme raporları, cihaz modeli, işletim sistemi sürümü, uygulama sürümü, kişisel içerik barındırmayan hata kayıtları | uygulama |
| Kullanım analitiği (yalnızca rızayla) | "antrenman tamamlandı", "ekran görüntülendi" gibi uygulama olayları, uygulama ve cihaz dili, premium durumu, ülke (IP adresinden çıkarılır) | uygulama |

**Toplamadığımız veriler:** ad, e-posta adresi, telefon numarası, kesin veya yaklaşık konum (Analytics, yalnızca rızanızla ve IP adresinizden yalnızca ülkeyi çıkarır), rehber, fotoğraflar, reklam tanımlayıcınız (IDFA) ve Apple Sağlık verileri.

**Yalnızca cihazınızda tutulanlar:** yapay zekâ koçu sohbet geçmişiniz ve widget verileriniz. Koç mesajları cevap üretilmesi için sunucumuz üzerinden OpenAI'a iletilir (bkz. bölüm 5), ancak sohbet geçmişinin kendisi sunucumuzda saklanmaz. **İstisna:** bir koç cevabını bildirirseniz (uzun basma › Bildir), o cevap ve ondan önceki mesajınız, seçtiğiniz sebep ve eklediğiniz not ile birlikte incelememiz için sunucumuza gönderilir ve hesap kimliğinizle saklanır.

## 4. İşleme amaçları ve hukuki sebepler

| Amaç | Veriler | Hukuki sebep (KVKK) | Hukuki sebep (GDPR) |
|---|---|---|---|
| Uygulamanın sunulması: antrenman kaydı, gelişim takibi, eşitleme, programlar, raporlar, widget'lar | hesap, profil, sağlık ve fitness verileri | sağlık verileri için **açık rıza** (md. 6). Diğerleri için bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (md. 5/2-c). | sağlık verileri için **açık rıza** (md. 9/2-a). Diğerleri için sözleşmenin ifası (md. 6/1-b). |
| Yapay zekâ özellikleri: koç sohbeti, yapay zekâ programı, kilo yorumu, haftalık özet | bölüm 5'te sayılan veriler | açık rıza (md. 6), sözleşme (md. 5/2-c) | açık rıza (md. 9/2-a), sözleşme (md. 6/1-b) |
| Antrenman hatırlatmaları ve haftalık özet bildirimleri | bildirim verileri, hesap kimliği | sözleşme (md. 5/2-c). Bildirimler yalnızca iOS'ta bildirimlere izin verdikten sonra gönderilir. | sözleşme (md. 6/1-b) |
| Abonelik: premium durumunun kontrolü ve geri yüklenmesi | satın alma verileri, hesap kimliği | sözleşme (md. 5/2-c), hukuki yükümlülük (md. 5/2-ç) | sözleşme (md. 6/1-b), hukuki yükümlülük (md. 6/1-c) |
| Kötüye kullanımın önlenmesi: yapay zekâya gönderilen serbest metnin denetlenmesi, kullanım limitleri, ücretsiz denemenin tekrar tekrar kullanılmasının önlenmesi | yapay zekâ girdileri, hesap kimliği, cihaz tanımlayıcısının tek yönlü özeti (hash), kullanılan ücretsiz mesaj sayısı | temel hak ve özgürlüklerinize zarar vermemek kaydıyla veri sorumlusunun meşru menfaati (md. 5/2-f) | meşru menfaat (md. 6/1-f) |
| Güvenlik: bildirdiğiniz koç cevaplarının incelenmesi, kötüye kullanımın ele alınması ve koçun daha güvenli hale getirilmesi | bildirilen koç cevapları, hesap kimliği | meşru menfaat (md. 5/2-f); içerdikleri sağlık verileri için açık rıza (md. 6) | meşru menfaat (md. 6/1-f); içerdikleri sağlık verileri için açık rıza (md. 9/2-a) |
| Hataları düzeltmek ve uygulamayı geliştirmek için çökme raporları ve kullanım analitiği | tanılama, kullanım analitiği | **açık rıza** (md. 5/1) | **rıza** (md. 6/1-a) |
| Rızanızı verdiğinizi, ne zaman ve hangi metne verdiğinizi ispatlamak | rıza kayıtları | bir hakkın tesisi, kullanılması veya korunması (md. 5/2-e) | rızayı ispat etme hukuki yükümlülüğü (md. 6/1-c ile md. 7/1) |
| Başvurularınızı yanıtlamak ve mevzuata uymak | mesajınız, hesap kimliği | hukuki yükümlülük (md. 5/2-ç), bir hakkın tesisi, kullanılması veya korunması (md. 5/2-e) | hukuki yükümlülük (md. 6/1-c), meşru menfaat (md. 6/1-f) |

**Kişisel veri toplama yöntemi.** Veriler, uygulamaya girdiğiniz bilgiler, cihaz sensörleri ve uygulamanın çalışması sırasında elektronik ortamda otomatik yollarla toplanır.

**Açık rızanız.** Uygulama, herhangi bir sağlık verisi kaydetmeden önce sağlık verilerinizin işlenmesi ve yurt dışına aktarılması (bölüm 7) için açık rızanızı ister. Analitik ve çökme raporlarına izin verip vermediğinizi ise ayrıca sorar. Analitik iznini istediğiniz zaman Ayarlar › Gizlilik'ten geri alabilirsiniz. Sağlık verileri Gori'nin temel işlevi olduğundan bu rızayı hesabınızı silerek (Profil › Hesabı sil) geri alırsınız. Rızanın geri alınması, o tarihe kadar yapılan işlemlerin hukuka uygunluğunu etkilemez. Rızanızı her verdiğinizde veya değiştirdiğinizde uygulama, rızanızı ispat edebilmemiz için sunucumuzda bir rıza kaydı saklar (neyi seçtiğiniz, ne zaman, hangi dilde ve gösterilen metinlerin parmak izi). Bu kayıt IP adresi veya cihaz tanımlayıcısı içermez ve sonradan değiştirilemez.

**Rızanızdan önce hiçbir şey.** İlk ekranda rızanızı verene kadar uygulama bize veya herhangi bir hizmet sağlayıcıya kişisel veri göndermez ve sağlık verisi saklamaz. Hesabınızı oluşturmaz, OneSignal, RevenueCat veya Firebase'e bağlanmaz, ilk ekranlardaki cevaplarınızı yalnızca bellekte tutar. Tek istisna, uygulama sürümünüzün hâlâ desteklenip desteklenmediğine dair anonim bir kontroldür (uygulama çevrimdışı olduğunu düşündüğü sürece de anonim bir bağlantı testi). Her internet isteğinde olduğu gibi bunlar IP adresinizi sunucumuza gösterir, ancak hesap veya cihaz tanımlayıcısı taşımaz.

**Rıza verilmezse.** Gori sağlık ve fitness verileri olmadan çalışamaz, bu yüzden bu rıza olmadan uygulama kullanılamaz. Analitiği reddetmenin uygulamanın işlevlerine hiçbir etkisi yoktur.

**Otomatik karar yok.** Hakkınızda hukuki veya benzer önemli sonuç doğuran, yalnızca otomatik işlemeye dayalı karar vermeyiz. Yapay zekâ önerileri yalnızca öneridir. Uygulayıp uygulamamaya siz karar verirsiniz. Yapay zekânın önerdiği program değişiklikleri ancak siz onayladıktan sonra uygulanır.

## 5. Yapay zekâ özellikleri

Gori'nin yapay zekâ özellikleri OpenAI modelleriyle çalışır. Uygulama OpenAI ile doğrudan iletişim kurmaz. İstekler sunucumuzdan geçer. Sunucu limitleri kontrol eder, serbest metni denetler ve yalnızca ilgili özelliğin ihtiyaç duyduğu verileri iletir:

- **Koç sohbeti:** mesajlarınız ve ekleriniz, son konuşma (en fazla 20 mesaj) ve premium kullanıcılar için kısa bir bağlam: hedef, deneyim, yaş, son antrenmandan ve son tartımdan bu yana geçen gün sayısı, aktif programınız.
- **Yapay zekâ programı:** hedef, deneyim, haftalık gün sayısı, mevcut ekipman, yazdığınız sakatlık ve notlar.
- **Kilo yorumu:** güncel ve önceki kilonuz, kayıtlıysa yağ oranı ve yağsız kütle.
- **Haftalık özet:** sunucumuzun antrenman, kilo ve adım verilerinizden hesapladığı haftalık istatistikler. Haftada bir otomatik çalışır, Ayarlar'dan kapatılabilir.
- **Denetim:** yapay zekâya gönderdiğiniz serbest metin, zararlı içeriği engellemek için önce OpenAI'ın içerik denetim hizmetinden geçer.

OpenAI bu verileri hizmet sağlayıcımız (veri işleyen) olarak işler. Bu metnin yazıldığı tarihte yürürlükte olan OpenAI API koşullarına göre API üzerinden gönderilen veriler **OpenAI modellerinin eğitiminde kullanılmaz**. OpenAI, mevzuat aksini gerektirmedikçe bu verileri kötüye kullanımı tespit etmek için en fazla 30 gün saklar, ardından siler. OpenAI'a hesap kimliğiniz, cihaz tanımlayıcınız, adınız veya iletişim bilgileriniz gönderilmez.

Yapay zekâ cevapları hatalı olabilir ve **tıbbi tavsiye değildir** (bkz. [Kullanım Koşulları]({{ '/tr/terms/' | relative_url }})). Lütfen sohbette kimliğinizi veya başkalarının kimliğini ortaya çıkaran bilgiler paylaşmayın.

## 6. Kişisel verilerin aktarıldığı taraflar

Kişisel verilerinizi satmayız, kiralamayız ve reklam amacıyla paylaşmayız. Aşağıdaki hizmet sağlayıcılarla (veri işleyenler) çalışırız. Apple dışındaki bu sağlayıcılar (aşağıya bakın) verileri yalnızca bize hizmetlerini sunmak için, kullanım koşullarının parçası olan veri işleme sözleşmeleri çerçevesinde işler:

| Sağlayıcı | Amaç | Konum |
|---|---|---|
| Supabase, Inc. (altyapı: Amazon Web Services) | veritabanı, kimlik doğrulama, sunucu fonksiyonları | veritabanı AB'de (İrlanda). Sunucu fonksiyonları size en yakın bölgede çalışabilir. |
| OpenAI (OpenAI, L.L.C. ve bağlı şirketleri) | yapay zekâ özellikleri ve içerik denetimi | ABD |
| Google (Firebase Crashlytics ve Google Analytics for Firebase) | çökme raporları ve kullanım analitiği, yalnızca rızayla | ABD ve Google'ın faaliyet gösterdiği diğer ülkeler |
| OneSignal, Inc. | anlık bildirim gönderimi | ABD |
| RevenueCat, Inc. | abonelik yönetimi ve premium durumunun kontrolü | ABD |
| Apple Inc. | App Store satın almaları ve bildirim iletimi (APNs) | ABD ve diğer ülkeler |

Apple, satın alma ve ödeme verilerini kendi gizlilik politikası kapsamında bağımsız veri sorumlusu olarak işler. Ayrıca mevzuatın gerektirdiği hallerde verileri talep etmeye yetkili kamu kurum ve kuruluşlarıyla, bir hakkın tesisi, kullanılması veya korunması için gerekli olduğunda ise ilgili taraflarla paylaşabiliriz.

## 7. Yurt dışına aktarım

Yukarıdaki sağlayıcıların bir kısmı Türkiye ve Avrupa Ekonomik Alanı (AEA) dışında, ağırlıklı olarak ABD'de bulunur veya verileri orada işler.

- **Türkiye'deki kullanıcılar için:** kişisel veriler KVKK md. 9 kapsamında, herhangi bir veri cihazınızdan çıkmadan önce rıza ekranında ayrı bir kutuyla verdiğiniz **açık rızaya** dayanılarak yurt dışına aktarılır. Bu sağlayıcılarla KVKK kapsamında **standart sözleşme imzalanmamıştır** ve md. 9'daki diğer güvencelerden hiçbiri mevcut değildir. Sağlayıcıların veri işleme sözleşmeleri onları verileri korumakla yükümlü kılar, ancak md. 9 kapsamında bir güvence değildir. Bu rızayı hesabınızı silerek (Profil › Hesabı sil) geri alabilirsiniz. Uygulama bu sağlayıcılar olmadan çalışamaz.
- **AEA, Birleşik Krallık ve İsviçre'deki kullanıcılar için:** aktarımlar, sağlayıcı sertifikalıysa Avrupa Komisyonu'nun AB-ABD Veri Gizliliği Çerçevesi (Data Privacy Framework) yeterlilik kararına, değilse sağlayıcıların veri işleme sözleşmelerindeki Standart Sözleşme Maddelerine (GDPR md. 46) dayanır.
- **Brezilya'daki kullanıcılar için:** aktarımlar LGPD md. 33'ün izin verdiği mekanizmalara, özellikle özel rızanıza ve sağlayıcıların veri işleme sözleşmelerindeki standart sözleşme maddelerine dayanır.

## 8. Saklama süreleri

- **Hesap, profil, sağlık ve fitness verileri:** hesabınız var olduğu sürece. Uygulamadan hesabınızı sildiğinizde veritabanımızdan hemen silinir (aşağıdaki rıza kayıtları hariç).
- **Bildirilen koç cevapları:** hesabınız var olduğu sürece; hesabınızı sildiğinizde veritabanımızdan silinir.
- **Rıza kayıtları:** hesabınız var olduğu sürece. Hesabınızı sildiğinizde rızanızın geri alındığını gösteren bir kayıt ekler, ardından kayıtları hesabınızdan ayırırız: yanlarında yalnızca hesap kimliğinizin tek yönlü özeti (hash) kalır, böylece bize hesap kimliğinizi gönderirseniz yine bulunabilirler. Bir uyuşmazlıkta rızanızı ispat edebilmek için (KVKK md. 5/2-e) silme tarihinden itibaren **3 yıl** saklanır, ardından otomatik silinir. Sağlık verisi içermez.
- **Teknik silme kayıtları** (eşitlemenin tutarlı kalması için hangi kayıtların silindiğini gösteren kayıtlar): 30 gün sonra silinir.
- **Altyapı sağlayıcımızın tuttuğu yedekler:** sağlayıcının yedekleme döngüsü içinde, en geç 30 gün içinde üzerine yazılır.
- **Haftalık özetler:** 12 hafta sonra otomatik silinir.
- **Ücretsiz deneme sayacı:** hesap silindikten sonra yeniden yüklemenin ücretsiz denemeyi sıfırlamaması için cihaz tanımlayıcısının tek yönlü özetini (hash) ve kullanılmış ücretsiz yapay zekâ mesajı sayısını saklarız. Bu kayıt sağlık verisi içermez ve silinen verilerinize ulaşmak için kullanılamaz.
- **RevenueCat'teki satın alma verileri:** hesabınızı sildiğinizde RevenueCat müşteri kaydınız silinir. Apple satın alma kayıtlarını kendi politikası ve yasal saklama kuralları çerçevesinde tutar.
- **OneSignal'daki bildirim verileri:** hesabınızı sildiğinizde OneSignal kullanıcı kaydınız silinir.
- **Çökme raporları:** 90 gün. **Kullanım analitiği:** en fazla 14 ay, ardından Google tarafından otomatik silinir.
- **OpenAI ile paylaşılan veriler:** bkz. bölüm 5 (en fazla 30 gün).
- **Cihazınızdaki veriler:** hesabınızı veya uygulamayı silene kadar.
- **Başvurularınız ve yanıtlarımız:** başvuruyu yanıtladığımızı ispatlamak için gereken süre boyunca, en fazla yasal zamanaşımı süreleri kadar.

Saklama süresi dolan veriler silinir, yok edilir veya anonim hale getirilir.

## 9. Güvenlik

Bağlantılar şifrelidir (TLS). Veritabanına erişim satır düzeyinde güvenlikle kısıtlanır, böylece her hesap yalnızca kendi kayıtlarına ulaşabilir. Sunucu anahtarları uygulamada tutulmaz. Sağlayıcılarımız verileri depolarken şifreler. Kayıtlarda (log) sağlık verisi, mesaj içeriği veya erişim anahtarı bulunmaz. Hiçbir sistem kusursuz değildir, ancak verilerinizi korumak için makul teknik ve idari tedbirleri alırız.

## 10. Haklarınız

Verilerinizin çoğunu uygulamada görebilir ve düzenleyebilirsiniz. **Profil › Hesabı sil** ile her şeyi istediğiniz an silebilirsiniz.

### KVKK md. 11 kapsamındaki haklarınız
Kişisel verilerinizin işlenip işlenmediğini öğrenme; işlenmişse buna ilişkin bilgi talep etme; işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme; yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme; eksik veya yanlış işlenmişse düzeltilmesini isteme; KVKK md. 7'de öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme; düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme; işlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme; kanuna aykırı işleme sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme.

**Başvuru:** Haklarınızı kullanmak için Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ uyarınca **Hançerli Mahallesi, Atatürk Bulvarı No: 112/9, İlkadım/Samsun, Türkiye** adresine yazılı olarak (ıslak imzalı dilekçeyle) ya da **[info@getgori.com](mailto:info@getgori.com)** adresine e-posta ile başvurabilirsiniz. Anonim bir hesabı başka türlü tanımlayamayacağımız için lütfen uygulamada gösterilen **hesap kimliğinizi** (Ayarlar › Gizlilik) başvurunuza ekleyin. Başvurunuz en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. Başvurunuzun reddedilmesi, verilen cevabı yetersiz bulmanız veya süresinde cevap verilmemesi halinde Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.

### AEA, Birleşik Krallık ve İsviçre (GDPR / UK GDPR / FADP)
Erişim (md. 15), düzeltme (md. 16), silme (md. 17), kısıtlama (md. 18), veri taşınabilirliği (md. 20) ve meşru menfaate dayanan işlemeye **itiraz** (md. 21) hakları. Ayrıca ikamet ettiğiniz veya çalıştığınız ülkedeki ya da ihlalin gerçekleştiği yerdeki veri koruma otoritesine şikâyette bulunabilirsiniz.

### Brezilya (LGPD md. 18)
İşlemenin varlığının teyidi, erişim, düzeltme, gereksiz veya aşırı verilerin anonimleştirilmesi, engellenmesi veya silinmesi, taşınabilirlik, rızaya dayalı işlenen verilerin silinmesi, paylaşım hakkında bilgi, rıza vermeme imkânı ve sonuçları hakkında bilgi, rızanın geri alınması. Ulusal Veri Koruma Otoritesine (ANPD) şikâyette bulunabilirsiniz.

### Kaliforniya ve diğer ABD eyaletleri
Kişisel bilgilerinizi satmayız ve davranışsal reklam amacıyla "paylaşmayız". Hassas kişisel bilgileri (sağlık verileri) yalnızca talep ettiğiniz hizmeti sunmak için kullanırız. Bilme, silme ve düzeltme haklarına sahipsiniz. Bu hakları kullandığınız için size ayrımcılık yapılmaz.

## 11. Cihaz izinleri

- **Hareket ve Fitness:** yalnızca günlük adımlarınızı saymak için kullanılır. iOS Ayarlar › Gizlilik ve Güvenlik › Hareket ve Fitness'tan kapatabilirsiniz.
- **Bildirimler:** antrenman hatırlatmaları, haftalık özetler ve adım hedefleri için kullanılır. iOS Ayarlar › Bildirimler › Gori'den kapatabilirsiniz.

## 12. Çocuklar

Gori **18 yaş ve üzeri** kişiler içindir. Uygulama çocuklara yönelik değildir ve 18 yaşından küçüklerin verilerini bilerek işlemeyiz. Gori'yi reşit olmayan birinin kullandığını düşünüyorsanız bize yazın, verileri sileriz.

## 13. Değişiklikler

Uygulama veya mevzuat değiştiğinde bu metni güncelleyebiliriz. En üstteki tarih güncel sürümü gösterir. Önemli değişiklikleri uygulamada bildiririz ve mevzuatın gerektirdiği hallerde rızanızı yeniden isteriz.

## 14. Dil

Bu metin Türkçe, İngilizce, Almanca, İspanyolca ve Brezilya Portekizcesi olarak yayımlanır. Sürümler arasında fark olursa, ülkenizin emredici hukuku aksini öngörmedikçe, Türkiye'deki kullanıcılar için Türkçe, Brezilya'daki kullanıcılar için Portekizce, diğer herkes için İngilizce sürüm esas alınır.
