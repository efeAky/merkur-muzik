export function KvkkContent() {
  return (
    <>
      <p className="font-semibold text-black">
        MERKÜR MÜZİK VE SANAT AKADEMİSİ – KVKK AYDINLATMA METNİ
      </p>

      <div className="space-y-1">
        {/* TODO: Veri sorumlusu marka adı değil, resmî kimlik olmalı: vergi
            levhasındaki ad soyad ya da şirket unvanı + MEB izin belgesindeki
            kurum adı (ör. "Özel Merkür Müzik ve Sanat Kursu"). Akademiden
            bekleniyor. */}
        <p>
          <span className="font-semibold text-black">Veri Sorumlusu:</span>{" "}
          Merkür Müzik ve Sanat Akademisi
        </p>
        <p>
          <span className="font-semibold text-black">Adres:</span> Merkez Mahallesi,
          Nurtanesi Sokağı 11/A - 13/A, 34782 Çekmeköy/İstanbul
        </p>
        <p>
          <span className="font-semibold text-black">Telefon:</span> 0551 470
          82 02
        </p>
      </div>

      <p>
        6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;)
        uyarınca, Merkür Müzik ve Sanat Akademisi (&ldquo;Kurum&rdquo;) olarak, veri
        sorumlusu sıfatıyla, kişisel verilerinizin güvenliğine önem veriyor ve
        sizleri bilgilendirmek istiyoruz.
      </p>

      <div>
        <h4 className="font-semibold text-black">
          1. Hangi Kişisel Verilerinizi İşliyoruz?
        </h4>
        <p className="mt-2">
          Sitemizi ziyaret etmeniz, bizimle telefon, WhatsApp veya Instagram
          üzerinden iletişime geçmeniz halinde; iletişim bilgileriniz (ad,
          soyad, telefon numarası, sosyal medya kullanıcı adı), bize
          gönderdiğiniz mesajların içeriği ve işlem güvenliği bilgileriniz (IP
          adresi, web sitesi temel bağlantı kayıtları) işlenmektedir.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-black">
          2. Kişisel Verilerinizin İşlenme Amaçları
        </h4>
        <p className="mt-2">Toplanan kişisel verileriniz;</p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            Kurumumuz tarafından sunulan eğitim ve hizmetlerden sizleri
            faydalandırmak,
          </li>
          <li>
            İletişim taleplerinize (telefon, WhatsApp, Instagram üzerinden) yanıt
            vermek ve rehberlik sağlamak,
          </li>
          <li>Web sitemizin temel işlevselliğini ve güvenliğini sağlamak,</li>
          <li>
            T.C. Millî Eğitim Bakanlığı (MEB) mevzuatından doğan yasal
            yükümlülüklerimizi yerine getirmek amaçlarıyla işlenmektedir.
          </li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-black">
          3. Kişisel Verilerin Aktarılması
        </h4>
        <p className="mt-2">
          Kişisel verileriniz, yukarıda belirtilen amaçlarla ve KVKK&rsquo;nın
          8. ve 9. maddelerine uygun olarak aşağıdaki alıcılara
          aktarılabilmektedir:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <span className="font-semibold text-black">
              Yetkili kamu kurum ve kuruluşları
            </span>{" "}
            (T.C. Millî Eğitim Bakanlığı): yasal yükümlülüklerimizin yerine
            getirilmesi amacıyla.
          </li>
          {/* TODO: Türkiye'deki hosting'e (Daha.net) taşınınca bu madde
              "Barındırma hizmeti sağlayıcımız Cloud Teknoloji A.Ş. (daha.net):
              sunucuları İstanbul'da, yurt dışına aktarım yok" olarak
              değiştirilecek. */}
          <li>
            <span className="font-semibold text-black">
              Barındırma hizmeti sağlayıcımız Vercel Inc.:
            </span>{" "}
            Web sitemizin çalışabilmesi için ziyaretiniz sırasında oluşan IP
            adresi ve bağlantı kayıtları, sunucuları yurt dışında (ağırlıklı
            olarak ABD&rsquo;de) bulunan bu hizmet sağlayıcı tarafından
            işlenmektedir.
          </li>
          <li>
            <span className="font-semibold text-black">
              WhatsApp ve Instagram (Meta):
            </span>{" "}
            Bizimle WhatsApp veya Instagram üzerinden iletişime geçmeniz
            hâlinde mesajlarınız, bu hizmetleri sunan Meta&rsquo;nın yurt
            dışındaki sunucularında işlenmektedir. Bu kanalları kullanmak
            istemezseniz bize telefonla da ulaşabilirsiniz.
          </li>
        </ul>
        <p className="mt-2">
          Kişisel verileriniz reklam veya analiz amacıyla üçüncü taraflara
          aktarılmamaktadır.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-black">
          4. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi
        </h4>
        <p className="mt-2">
          Kişisel verileriniz, web sitemizi ziyaretiniz esnasında teknik
          olarak zorunlu bağlantı verileri vasıtasıyla veya iletişim
          kanallarımız üzerinden bizimle doğrudan paylaşmanız suretiyle
          toplanmaktadır. Bu süreçte verileriniz, KVKK&rsquo;nın 5/2
          maddesindeki şu hukuki sebeplere dayanılarak işlenmektedir:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            &ldquo;Bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya
            ilgili olması&rdquo; (5/2-c): ders ve kayıt taleplerinize yanıt
            vermek ve eğitim hizmetini sunmak,
          </li>
          <li>
            &ldquo;Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi
            için zorunlu olması&rdquo; (5/2-ç): MEB mevzuatından doğan
            yükümlülüklerimiz,
          </li>
          <li>
            &ldquo;Veri sorumlusunun meşru menfaatleri için zorunlu
            olması&rdquo; (5/2-f): web sitemizin güvenliği ve temel bağlantı
            kayıtları.
          </li>
        </ul>
      </div>

      <div>
        <h4 className="font-semibold text-black">
          5. KVKK&rsquo;nın 11. Maddesi Kapsamındaki Haklarınız
        </h4>
        <p className="mt-2">
          KVKK&rsquo;nın 11. maddesi uyarınca Kurumumuza başvurarak:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>Kişisel verinizin işlenip işlenmediğini öğrenme,</li>
          <li>Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme,</li>
          <li>
            Kişisel verilerinizin işlenme amacını ve bunların amacına uygun
            kullanılıp kullanılmadığını öğrenme,
          </li>
          <li>
            Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı
            üçüncü kişileri bilme,
          </li>
          <li>
            Kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde
            bunların düzeltilmesini isteme,
          </li>
          <li>
            KVKK&rsquo;nın 7. maddesinde öngörülen şartlar çerçevesinde
            kişisel verilerinizin silinmesini veya yok edilmesini isteme,
          </li>
          <li>
            Düzeltme, silme veya yok etme işlemlerinin, kişisel verilerinizin
            aktarıldığı üçüncü kişilere bildirilmesini isteme,
          </li>
          <li>
            İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz
            edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz
            etme,
          </li>
          <li>
            Kişisel verilerinizin kanuna aykırı olarak işlenmesi sebebiyle
            zarara uğramanız hâlinde zararın giderilmesini talep etme
          </li>
        </ul>
        <p className="mt-2">
          haklarına sahipsiniz. Haklarınızı kullanmak için yukarıda belirtilen
          açık adresimize yazılı olarak başvurabilirsiniz.
        </p>
      </div>
    </>
  );
}
