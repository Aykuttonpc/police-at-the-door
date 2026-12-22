import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'grup',
    name: 'Huzur Apt. Sakinleri',
    sub: '14 kişi',
    group: true,
    color: '#3F55E0',
    messages: [
      { id: 'g1', from: 'Hikmet Bey, 4. kat', text: 'Kemal Bey, asansör üç aydır çalışmıyor. Dizlerim bitti.', time: 'Pzt 09.12' },
      { id: 'g2', from: 'ben', text: 'Komşular, parça Almanya’dan geliyor, gümrükte takıldı. Az sabır.', time: 'Pzt 09.40' },
      { id: 'g3', from: 'Hikmet Bey, 4. kat', text: 'Üç aydır hangi gümrük bu? Bu gidişle yöneticiliğe ben adayım.', time: 'Pzt 09.41' },
      { id: 'g6', from: 'Nurten Hanım, 3. kat', text: 'Hikmet Bey, denetçi sizsiniz. Defteri her ay siz imzalıyorsunuz.', time: 'Pzt 09.44' },
      { id: 'g4', from: 'Nurten Hanım, 3. kat', text: 'Geceleri tavandan bir titreşim geliyor. Deprem mi oluyor, yalnız bana mı?', time: 'Çar 02.31' },
      { id: 'g7', from: 'Nurten Hanım, 3. kat', text: 'Hikmet Bey, siz aramızdaki kattasınız. Duymuyor musunuz?', time: 'Çar 09.05' },
      { id: 'g8', from: 'Hikmet Bey, 4. kat', text: 'Ben ağır uyurum. Hiçbir şey duymam.', time: 'Çar 09.07' },
      { id: 'g5', from: 'Hikmet Bey, 4. kat', text: 'Ben polisi aradım. 120.000 liranın hesabı sorulacak.', time: '18.32' },
    ],
  },
  {
    id: 'hikmet',
    name: 'Hikmet Bey, 4. kat',
    sub: 'tam alt katında',
    color: '#8A6A2A',
    messages: [
      { id: 'h1', from: 'Hikmet Bey, 4. kat', text: 'Toplama bitti Kemal Bey. 120.000 liranın tamamı kasada. Saymanıza gerek yok, ben saydım.', time: '8 Eyl' },
      { id: 'h2', from: 'ben', text: 'Elinize sağlık Hikmet Bey.', time: '8 Eyl' },
      { id: 'h3', from: 'Hikmet Bey, 4. kat', text: 'Dört adam size beş kat boyunca bir kutu taşıdı. Asansör parçası mı o?', time: '16 Eyl' },
      { id: 'h4', from: 'ben', text: 'Evet. Yedek parça.', time: '16 Eyl' },
      { id: 'h5', from: 'Hikmet Bey, 4. kat', text: 'Parçanın kol dayama yeri var mı?', time: '17 Eyl' },
    ],
  },
  {
    id: 'rifat',
    name: 'Bacanak Rıfat',
    sub: 'çevrimiçi',
    color: '#C46A3B',
    messages: [
      { id: 'r1', from: 'Bacanak Rıfat', text: 'Koltuk efsane. Haftada iki gün bende kalsın demiştin.', time: 'Sal 21.05' },
      { id: 'r2', from: 'ben', text: 'Kimseye söyleme, apartmanın parasıyla aldım.', time: 'Sal 21.06' },
      { id: 'r3', from: 'Bacanak Rıfat', text: 'Mezara kadar. Cuma alırım.', time: 'Sal 21.06' },
      { id: 'r5', from: 'Bacanak Rıfat', text: 'Kızma ama siz yokken Nurten Hanım’ı 20 dakika oturttum. 200 lira verdi. Yarısı senin.', time: 'Cmt 16.40' },
      { id: 'r4', from: 'Bacanak Rıfat', text: 'Maça geliyor musun pazar?', time: 'Dün 13.20' },
    ],
  },
  {
    id: 'cemil',
    name: 'Asansörcü Cemil',
    sub: 'son görülme 17.55',
    color: '#5B6C8F',
    messages: [
      { id: 'c4', from: 'Asansörcü Cemil', text: 'Abi parça 84.000. Hikmet Bey faturaya 120.000 yaz dedi. Hangisini yazayım?', time: '7 Eyl' },
      { id: 'c1', from: 'Asansörcü Cemil', text: 'Abi parça Gebze’de, rafta duruyor. Kapora gelsin, yarın takarım.', time: '14 Eyl' },
      { id: 'c2', from: 'ben', text: 'Haftaya hallederiz Cemil.', time: '14 Eyl' },
      { id: 'c3', from: 'Asansörcü Cemil', text: 'Abi hangi hafta?', time: '2 Kas' },
      { id: 'c5', from: 'Asansörcü Cemil', text: 'Abi parça hâlâ rafta. Artık üstüne çayımı koyuyorum.', time: '4 Ara' },
    ],
  },
  {
    id: 'sevgi',
    name: 'Sevgi',
    sub: 'evde, mutfakta',
    color: '#A8506B',
    messages: [
      { id: 's1', from: 'Sevgi', text: 'Kemal, salona uzay mekiği gibi bir şey kurdular. Parası nereden?', time: '16 Eyl' },
      { id: 's2', from: 'ben', text: 'İkramiye çıktı canım. Sağlığımıza yatırım.', time: '16 Eyl' },
      { id: 's4', from: 'Sevgi', text: 'Her pazartesi giden 2.000 lira kime Kemal? Başka biri mi var?', time: '30 Kas' },
      { id: 's5', from: 'ben', text: 'Spor salonu canım.', time: '30 Kas' },
      { id: 's6', from: 'Sevgi', text: 'Spor salonunu aradım. Kemal diye birini tanımıyorlar.', time: '2 Ara' },
      { id: 's3', from: 'Sevgi', text: 'Ekmek al.', time: '17.10' },
    ],
  },
  {
    id: 'numara',
    name: 'Kayıtsız numara',
    sub: 'son görülme gizli',
    color: '#3B4550',
    messages: [
      { id: 'x1', from: 'Kayıtsız numara', text: 'Koltuğu biliyorum. Her pazartesi 2.000 lira, yoksa grup da öğrenir.', time: '14 Kas' },
      { id: 'x2', from: 'ben', text: 'Kimsiniz?', time: '14 Kas' },
      { id: 'x3', from: 'Kayıtsız numara', text: 'Beni merdivenlere mahkûm ettin. Dizlerim bitti. Acımam.', time: '14 Kas' },
      { id: 'x5', from: 'Kayıtsız numara', text: 'Gece ikiyi on dokuz geçiyor, yine turbodasın. Uyuyamıyorum.', time: '02.19' },
      { id: 'x4', from: 'Kayıtsız numara', text: 'Bu pazartesi para gelmedi. Günah benden gitti.', time: '18.05' },
    ],
  },
  {
    id: 'kosk',
    name: 'RAHATKÖŞK',
    sub: 'işletme',
    color: '#7A6A52',
    messages: [
      { id: 'k1', from: 'RAHATKÖŞK', text: 'Sayın KEMAL ÖZKAN, 84.000 TL tutarındaki Sultan Pro masaj koltuğunuz teslim edildi. Güle güle oturun.', time: '16 Eyl' },
      { id: 'k2', from: 'RAHATKÖŞK', text: 'Sultan Pro’da turbo modu denediniz mi? Komşularınız fark edecek.', time: '20 Eyl' },
      { id: 'k3', from: 'RAHATKÖŞK', text: '90 günlük memnuniyet garantiniz 15 Aralık’ta bitiyor. O güne kadar iade edin, paranızın tamamını geri alın.', time: '1 Ara' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_selfie', title: 'Tahtımda', detail: 'Bugün 02.14. Altına “Benim tahtım, kimse oturamaz” yazmışsın.' },
  { id: 'p_kutu', title: 'Teslimat günü', detail: '16 Eylül. Kutunun etiketinde “Alıcı: Huzur Apt. Yönetimi” yazıyor.' },
  { id: 'p_asansor', title: 'Asansör kapısı', detail: '9 Eylül. Kendi el yazınla: “ARIZALI, parça bekleniyor”.' },
  { id: 'p_defter', title: 'Karar defteri', detail: '8 Eylül. “Toplanan 120.000. Kasada 84.000.” İmza: Denetçi Hikmet Kural.' },
  { id: 'p_kedi', title: 'Tekir', detail: 'Dün. Kedi, koltuğun kumandasının yanında uyuyor.' },
  { id: 'p_fatura', title: 'Fatura', detail: 'Sultan Pro, 84.000 TL. Ad: Kemal Özkan.' },
];

const notes: Note[] = [
  { id: 'n_bahane', title: 'Grup için bahaneler', body: '1. Parça gümrükte (kullanıldı)\n2. Gümrükte grev var\n3. Yanlış parça geldi\n4. Cemil hasta\n5. Merdiven kalbe iyi gelir' },
  { id: 'n_plan', title: 'Parayı geri koyma planı', body: 'Ayda 500 TL koysam 168 ay.\n14 yıl ediyor.\nHikmet Bey o zamana kadar unutur.' },
  { id: 'n_hesap', title: 'Tutmayan hesap', body: 'Toplanan: 120.000\nBana gelen: 84.000\nArada 36.000 var.\nOnu ben almadım. Kime sorsam kendimi ele veririm.' },
  { id: 'n_liste', title: 'Alışveriş', body: 'Ekmek\nKedi maması\nMinder (koltuk için)' },
  { id: 'n_iade', title: 'Koltuğu iade etsem', body: 'Son gün: 15 Aralık\nOrijinal kutusu şart.\nKutuyu Nurten Hanım’a verdim.\nKomodin yapmış. Üstünde lamba var.' },
  { id: 'n_tarife', title: 'Koltuk tarifesi', body: '20 dakika: 200 TL\nTurbo: 50 TL fark\nKomşuya indirim yok\nHikmet Bey sorarsa kapalıyız' },
];

const voices: Voice[] = [
  { id: 'v_rifat', from: 'Bacanak Rıfat', length: '0.14', text: '“Geçen gece turboya aldım, bina sallandı! Nurten Hanım iki kat aşağıdan süpürgeyle tavana vurdu. Hayatımın en güzel gecesiydi.”' },
  { id: 'v_nurten', from: 'Nurten Hanım', length: '0.11', text: '“Kemal Bey oğlum, koltuk belime çok iyi geldi. Salı yine gelirim. Hikmet duymasın, o her şeyi deftere yazar.”' },
  { id: 'v_anne', from: 'Annem', length: '0.09', text: '“Oğlum yönetici olmuşsun, apartmanın parasına sahip çık. Seninle gurur duyuyorum.”' },
  { id: 'v_sevgi', from: 'Sevgi', length: '0.08', text: '“Kemal, kedi yine kumandaya bastı, turbo açıldı. Elimde çorba vardı. Vardı.”' },
  { id: 'v_hikmet', from: 'Hikmet Bey, 4. kat', length: '0.10', text: '“Kemal Bey, kapınızdan vızıltı geliyor. Kulağımı dayadım, on dakika dinledim. Bir şey duymadım.”' },
];

const bank: BankRow[] = [
  { id: 'b1', date: '15 Eyl', title: 'Huzur Apt. Asansör Fonu', note: 'Açıklama: geçici', amount: '+84.000' },
  { id: 'b2', date: '15 Eyl', title: 'RAHATKÖŞK MOBİLYA', note: 'Kart ile ödeme', amount: '−84.000' },
  { id: 'b3', date: '17 Eyl', title: 'Bakkal Şaban', note: 'Ekmek', amount: '−15' },
  { id: 'b4', date: '16 Kas', title: 'H. KURAL', note: 'Açıklama: spor salonu', amount: '−2.000' },
  { id: 'b5', date: '23 Kas', title: 'H. KURAL', note: 'Açıklama: spor salonu', amount: '−2.000' },
  { id: 'b6', date: '30 Kas', title: 'H. KURAL', note: 'Açıklama: spor salonu', amount: '−2.000' },
  { id: 'b7', date: '2 Ara', title: 'Elektrik Faturası', note: 'Geçen yılın iki katı', amount: '−1.240' },
  { id: 'b8', date: '5 Ara', title: 'Bacanak Rıfat', note: 'Açıklama: yarısı senin', amount: '+100' },
];

const live: Live[] = [
  {
    id: 'new_nurten', thread: 'grup', from: 'Nurten Hanım, 3. kat',
    text: 'Polise avizemi gösteriyorum. Üç aydır ilk kez sallanmıyor. Tuhaf değil mi?',
    answers: [
      { id: 'new_nurten_a', text: 'Çamaşır makinesini kapattım, ondandır.', reads: [
        { question: 'titresim', option: 'makine', delta: -8, reply: 'Avize durunca Nurten Hanım’a da makine demişsiniz. Kadın rahatladı. Ben de biraz.', good: true },
        { question: 'titresim', option: 'kedi', delta: 14, reply: 'Az önce Nurten Hanım’a çamaşır makinesi demişsiniz. Kediyi mi yıkıyorsunuz?' },
      ] },
      { id: 'new_nurten_b', text: 'Depremler de arada dinlenir.', reads: [
        { question: 'titresim', option: 'makine', delta: 13, reply: 'Nurten Hanım’a “Depremler de dinlenir” yazmışsınız. Fay hattı mı, çamaşır mı, seçin.' },
        { question: 'titresim', option: 'kedi', delta: 13, reply: 'Nurten Hanım’a deprem demişsiniz. Kediniz kaç şiddetinde?' },
      ] },
    ],
  },
  {
    id: 'new_rifat', thread: 'rifat', from: 'Bacanak Rıfat',
    text: 'Saat sekizde bendeyiz, 45 dakika. Turboyu ısıt.',
    reads: [
      { question: 'rifat', option: 'mac', delta: 9, reply: 'Maç diyorsunuz. Rıfat az önce “Turboyu ısıt” yazmış. Hangi takım bu?' },
    ],
    answers: [
      { id: 'new_rifat_a', text: 'Bu akşam koltuk kapalı.', reads: [
        { question: 'koltuk', option: 'rifat', delta: 20, reply: 'Koltuk Rıfat’ın ama “Bu akşam kapalı” diyen sizsiniz. Mesai saati de var mı?' },
        { question: 'rifat', option: 'mac', delta: 10, reply: '“Bu akşam koltuk kapalı.” Pazar günü koltuk mu oynuyor?' },
      ] },
      { id: 'new_rifat_b', text: 'Gel, koltuğunu al götür.', reads: [
        { question: 'koltuk', option: 'rifat', delta: -6, reply: 'Rıfat’a “Koltuğunu al götür” yazmışsınız. Koltuğunu. Bir tek o şaşırmış.', good: true },
        { question: 'tamir', option: 'iade', delta: 10, reply: 'Bana iade diyorsunuz, Rıfat’a “Koltuğunu al götür.” Bu koltuk iki yere birden gidemez.' },
      ] },
    ],
  },
  {
    id: 'new_numara', thread: 'numara', from: 'Kayıtsız numara',
    text: 'Polis merdivende diye fiyat düşmez. 2.000 lira. Merdiven farkı ayrıca.',
    reads: [
      { question: 'bank_havale', option: 'santaj', delta: -4, reply: 'Ben merdivendeyken bile yazmış. Merdiven farkı istiyor. Ben de isterdim.', good: true },
    ],
    answers: [
      { id: 'new_numara_a', text: 'Fişini keserseniz öderim.', reads: [
        { question: 'bank_havale', option: 'santaj', delta: -6, reply: 'Şantajcıdan fiş istemişsiniz. İlk kez görüyorum. Göndermemiş.', good: true },
        { question: 'bank_havale', option: 'spor', delta: 13, reply: 'Az önce bu para için birinden fiş istemişsiniz. Spor salonu fişi kendisi keser.' },
      ] },
      { id: 'new_numara_b', text: 'Yarın öderim. Yeter ki sus.', reads: [
        { question: 'bank_havale', option: 'spor', delta: 16, reply: '“Yeter ki sus.” Spor salonunuz çok mu konuşuyor?' },
        { question: 'bank_havale', option: 'santaj', delta: -9, reply: '“Yeter ki sus” yazmışsınız. Bunu kimse keyfinden yazmaz.', good: true },
        { question: 'son', option: 'arkasinda', delta: 6, reply: 'Sözünüzün arkasındasınız. Bir de “Yeter ki sus” var. Onun arkasında kim duruyor?' },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  rifat: { sent: 'Soran olursa koltuk senin. Bende emanet.', replyFrom: 'Bacanak Rıfat', reply: 'Tamamdır. Ama o zaman cuma değil, bu akşam alırım.' },
  grup: { sent: 'Müjde! Apartmanımıza ortak masaj koltuğu aldım, sığınağa inecek.', replyFrom: 'Nurten Hanım, 3. kat', reply: 'Titreşim o muydu! İlk sıra benim.' },
  cemil: { sent: 'Cemil, polis ararsa fatura işini olduğu gibi anlat.', replyFrom: 'Asansörcü Cemil', reply: 'Anlatırım abi. Hikmet Bey’in ses kaydı bile duruyor bende.' },
  sevgi: { sent: 'Polis sorarsa ikramiye de.', replyFrom: 'Sevgi', reply: 'NE POLİSİ KEMAL' },
};

/** What the officer reads out when a kept item gives the player away. */
const evidence: CaseFile['evidence'] = {
  g2: { where: 'Apartman grubu', text: '“Parça Almanya’dan geliyor, gümrükte takıldı.”' },
  g3: { where: 'Apartman grubu', text: '“Bu gidişle yöneticiliğe ben adayım.” Hikmet Bey' },
  g4: { where: 'Apartman grubu', text: '“Geceleri tavandan bir titreşim geliyor.” Nurten Hanım' },
  r2: { where: 'Rıfat’a mesajın', text: '“Kimseye söyleme, apartmanın parasıyla aldım.”' },
  c1: { where: 'Asansörcü Cemil', text: '“Abi parça Gebze’de, rafta duruyor.”' },
  c4: { where: 'Asansörcü Cemil', text: '“Parça 84.000. Hikmet Bey faturaya 120.000 yaz dedi.”' },
  g1: { where: 'Apartman grubu', text: '“Dizlerim bitti.” Hikmet Bey' },
  r5: { where: 'Bacanak Rıfat', text: '“Nurten Hanım’ı 20 dakika oturttum. 200 lira verdi.”' },
  s4: { where: 'Sevgi', text: '“Her pazartesi giden 2.000 lira kime Kemal?”' },
  x1: { where: 'Kayıtsız numara', text: '“Koltuğu biliyorum. Her pazartesi 2.000 lira.”' },
  x3: { where: 'Kayıtsız numara', text: '“Beni merdivenlere mahkûm ettin. Dizlerim bitti.”' },
  p_defter: { where: 'Karar defteri', text: '“Toplanan 120.000. Kasada 84.000.” İmza: Hikmet Kural' },
  n_hesap: { where: 'Notlar', text: '“Arada 36.000 var. Onu ben almadım.”' },
  v_nurten: { where: 'Nurten Hanım’ın sesli mesajı', text: '“Koltuk belime çok iyi geldi. Hikmet duymasın.”' },
  bank_havale: { where: 'Banka', text: 'Üç pazartesi, 2.000’er TL. Alıcı: H. KURAL' },
  s2: { where: 'Sevgi’ye mesajın', text: '“İkramiye çıktı canım.”' },
  g8: { where: 'Apartman grubu', text: '“Ben ağır uyurum. Hiçbir şey duymam.” Hikmet Bey' },
  h1: { where: 'Hikmet Bey', text: '“120.000 liranın tamamı kasada. Saymanıza gerek yok.”' },
  h3: { where: 'Hikmet Bey', text: '“Dört adam size beş kat boyunca bir kutu taşıdı.”' },
  h4: { where: 'Hikmet Bey’e mesajın', text: '“Evet. Yedek parça.”' },
  h5: { where: 'Hikmet Bey', text: '“Parçanın kol dayama yeri var mı?”' },
  r3: { where: 'Bacanak Rıfat', text: '“Mezara kadar. Cuma alırım.”' },
  c3: { where: 'Asansörcü Cemil', text: '“Abi hangi hafta?”' },
  c5: { where: 'Asansörcü Cemil', text: '“Parça hâlâ rafta. Artık üstüne çayımı koyuyorum.”' },
  s6: { where: 'Sevgi', text: '“Spor salonunu aradım. Kemal diye birini tanımıyorlar.”' },
  x4: { where: 'Kayıtsız numara, 18.05', text: '“Bu pazartesi para gelmedi.”' },
  x5: { where: 'Kayıtsız numara', text: '“Yine turbodasın. Uyuyamıyorum.”' },
  k3: { where: 'RAHATKÖŞK', text: '“15 Aralık’a kadar iade edin, paranızın tamamını geri alın.”' },
  p_kedi: { where: 'Fotoğraflar', text: 'Kedi, koltuğun kumandasının yanında uyuyor' },
  p_asansor: { where: 'Fotoğraflar', text: 'Asansör kapısındaki kâğıt: “ARIZALI, parça bekleniyor”' },
  n_liste: { where: 'Notlar', text: '“Ekmek, kedi maması, minder (koltuk için)”' },
  n_iade: { where: 'Notlar', text: '“Koltuğu iade etsem. Son gün: 15 Aralık.”' },
  n_tarife: { where: 'Notlar', text: '“20 dakika: 200 TL. Turbo: 50 TL fark.”' },
  v_anne: { where: 'Annenin sesli mesajı', text: '“Apartmanın parasına sahip çık. Seninle gurur duyuyorum.”' },
  v_sevgi: { where: 'Sevgi’nin sesli mesajı', text: '“Kedi yine kumandaya bastı, turbo açıldı.”' },
  v_hikmet: { where: 'Hikmet Bey’in sesli mesajı', text: '“Kulağımı dayadım, on dakika dinledim.”' },
  bank_elektrik: { where: 'Banka', text: 'Elektrik Faturası: geçen yılın iki katı' },
  bank_yarisi: { where: 'Banka', text: 'Rıfat’tan sana 100 TL. Açıklama: yarısı senin' },
  k1: { where: 'RAHATKÖŞK', text: '“Sayın KEMAL ÖZKAN, 84.000 TL... teslim edildi.”' },
  p_selfie: { where: 'Fotoğraflar', text: '“Benim tahtım, kimse oturamaz.”' },
  p_kutu: { where: 'Fotoğraflar', text: 'Kutunun etiketi: “Alıcı: Huzur Apt. Yönetimi”' },
  p_fatura: { where: 'Fotoğraflar', text: 'Fatura. Ad: Kemal Özkan' },
  n_bahane: { where: 'Notlar', text: '“Grup için bahaneler: 1. Parça gümrükte (kullanıldı)”' },
  n_plan: { where: 'Notlar', text: '“Ayda 500 TL koysam 168 ay.”' },
  v_rifat: { where: 'Rıfat’ın sesli mesajı', text: '“Turboya aldım, bina sallandı!”' },
  bank: { where: 'Banka', text: 'Asansör fonundan sana, senden RAHATKÖŞK’e: 84.000 TL' },
  fav_rifat: { where: 'Rıfat’a mesajın, az önce', text: '“Soran olursa koltuk senin. Bende emanet.”' },
  fav_grup: { where: 'Apartman grubu, az önce', text: '“Apartmanımıza ortak masaj koltuğu aldım.”' },
  fav_cemil: { where: 'Cemil’e mesajın, az önce', text: '“Fatura işini olduğu gibi anlat.”' },
  fav_sevgi: { where: 'Sevgi’ye mesajın, az önce', text: '“Polis sorarsa ikramiye de.”' },
  new_nurten: { where: 'Apartman grubu, az önce', text: '“Polise avizemi gösteriyorum. Üç aydır ilk kez sallanmıyor. Tuhaf değil mi?”' },
  new_nurten_a: { where: 'Apartman grubu, az önce', text: '“Çamaşır makinesini kapattım, ondandır.”' },
  new_nurten_b: { where: 'Apartman grubu, az önce', text: '“Depremler de arada dinlenir.”' },
  new_rifat: { where: 'Bacanak Rıfat, az önce', text: '“Saat sekizde bendeyiz, 45 dakika. Turboyu ısıt.”' },
  new_rifat_a: { where: 'Rıfat’a mesajın, az önce', text: '“Bu akşam koltuk kapalı.”' },
  new_rifat_b: { where: 'Rıfat’a mesajın, az önce', text: '“Gel, koltuğunu al götür.”' },
  new_numara: { where: 'Kayıtsız numara, az önce', text: '“Polis merdivende diye fiyat düşmez. 2.000 lira. Merdiven farkı ayrıca.”' },
  new_numara_a: { where: 'Kayıtsız numaraya mesajın, az önce', text: '“Fişini keserseniz öderim.”' },
  new_numara_b: { where: 'Kayıtsız numaraya mesajın, az önce', text: '“Yarın öderim. Yeter ki sus.”' },
};

/** Independent signs that money was missing before Kemal touched the fund. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'p_defter'), has(p, 'c4'), flagged(t, 'exposed'), p.favor === 'cemil' && !has(p, 'fav_cemil')].filter(Boolean).length;

const confess: Option = {
  id: 'itiraf',
  text: 'Ben aldım. O parayla masaj koltuğu aldım.',
  judge: (p) =>
    has(p, 'n_plan')
      ? { delta: -20, reply: 'Notlarında geri ödeme planın da var. 14 yıl sürüyor ama var.', evidence: 'n_plan', good: true, confess: true }
      : has(p, 'v_anne')
        ? { delta: -10, reply: 'Annenizin mesajını dinledim. Siz de yeni dinlemişsiniz galiba.', evidence: 'v_anne', good: true, confess: true }
        : { delta: 0, reply: 'Beş kat çıktım, ilk kez biri doğruyu söylüyor.', confess: true },
};

const questions: Question[] = [
  {
    id: 'telefon',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 28)
        return { text: 'Bir nefes alayım... Telefonunuz fabrikadan yeni çıkmış gibi. Bu akşam {n} şey silmişsiniz. Neden?', n, delta: 42 };
      if (threads[0].messages.some((m) => !has(p, m.id)))
        return { text: 'Bir nefes alayım... Telefonunuza bakıyorum. Apartman grubundan mesaj silmişsiniz. Aynı mesajlar Hikmet Bey’in telefonunda duruyor. Ne sildiniz?', delta: 18 };
      if (n > 0) return { text: 'Bir nefes alayım... “Son silinenler: {n} öğe.” Hepsi bu akşam. Ne sildiniz?', n };
      return { text: 'Bir nefes alayım... Hiçbir şey silmemişsiniz. Ya çok dürüstsünüz ya da çok yavaş. Hangisi?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'durust', text: 'Saklayacak bir şeyim yok.', judge: () => ({ delta: -5, reply: 'Bakacağız.' }) },
            { id: 'yavas', text: 'Gözlüğümü bulamadım.', judge: () => ({ delta: 3, reply: 'Gözlük kafanızda.' }) },
          ]
        : [
            {
              id: 'yer',
              text: 'Telefonda yer kalmamıştı.',
              judge: () =>
                p.deleted.length >= 12
                  ? { delta: 10, reply: 'Kaç gigabayt yalan varmış?' }
                  : { delta: 0, reply: 'Olabilir. Benimki de hep dolu.' },
            },
            {
              id: 'yok',
              text: 'Hiçbir şey silmedim.',
              judge: () => ({ delta: 18, reply: 'Ekranda sayı yazıyor Kemal Bey.' }),
            },
            {
              id: 'surpriz',
              text: 'Eşime sürpriz hazırlıyorum, onları sildim.',
              judge: () =>
                has(p, 's1') && has(p, 's2')
                  ? { delta: -5, reply: 'Eşinizle yazışmanız yerinde duruyor. Peki, inandım.', good: true }
                  : { delta: 12, reply: 'Eşinizle yazışmanızı da silmişsiniz. Mutfaktan ses geliyor: “Ne sürprizi?”' },
            },
          ],
  },
  {
    id: 'para',
    ask: () => ({ text: 'Asansör için toplanan 120.000 lira nerede?' }),
    options: (p, t) => [
      {
        id: 'gumruk',
        text: 'Parçaya ödedim. Parça gümrükte.',
        judge: () => {
          const claim = 'gumruk';
          if (has(p, 'n_bahane')) return { delta: 28, reply: 'Gümrük... Listede bir numara. Yanında da “kullanıldı” yazıyor.', evidence: 'n_bahane', claim };
          if (has(p, 'c1')) return { delta: 24, reply: 'Gebze ne zamandır yurt dışı?', evidence: 'c1', claim };
          if (has(p, 'c5')) return { delta: 24, reply: 'Asansörcü parçanın üstüne çayını koyuyormuş. Gümrükte mi içiyor?', evidence: 'c5', claim };
          if (has(p, 'h4')) return { delta: 20, reply: 'Hikmet Bey’e eylülde “geldi” demişsiniz. Parça sonra gümrüğe geri mi döndü?', evidence: 'h4', claim };
          if (has(p, 'g2')) return { delta: 6, reply: 'Gruba da öyle yazmışsınız. Asansörcüyü yarın ararım.', evidence: 'g2', claim };
          return { delta: 6, reply: 'Siz öyle diyorsunuz. Asansörcüyü yarın ararım.', claim };
        },
      },
      {
        id: 'hesap',
        text: 'Hesabımda, kuruşu kuruşuna duruyor.',
        judge: () => {
          const claim = 'hesap';
          return has(p, 'bank')
            ? { delta: 30, reply: 'Hesabınızda 212 lira var. Bir de şu iki satır.', evidence: 'bank', claim }
            : { delta: 14, reply: 'Güzel, açın bakalım. Uygulama nerede? O da mı yer kaplıyordu?', claim };
        },
      },
      {
        id: 'harcandi',
        text: 'Apartmanın iyiliği için harcandı.',
        judge: () =>
          has(p, 'p_kutu')
            ? { delta: -3, reply: 'Teslimat Huzur Apartmanı adına yapılmış, onu görüyorum. Devam edin.', evidence: 'p_kutu', good: true }
            : { delta: 8, reply: 'Ne güzel. Hangi iyilik, onu da anlatın.' },
      },
      {
        id: 'eksik',
        text: 'Bana 120.000 gelmedi ki. 84.000 geldi.',
        judge: () => {
          if (has(p, 'p_defter')) return { delta: -10, reply: 'Defterde de öyle yazıyor, imza da sizin değil. Peki o 84.000 nerede?', evidence: 'p_defter', good: true };
          if (has(p, 'h1')) return { delta: -2, reply: '“Saymanıza gerek yok” yazmış. Yirmi iki yılda bunu söyleyip doğru sayanı görmedim.', evidence: 'h1', good: true };
          if (has(p, 'n_hesap')) return { delta: 4, reply: 'Bunu not almışsınız ama kimseye söylememişsiniz. Neden?', evidence: 'n_hesap' };
          return { delta: 12, reply: 'Hikmet Bey 120.000 diyor. Sizin elinizde ne var?' };
        },
      },
      confess,
    ],
  },
  {
    id: 'koltuk',
    ask: (p) =>
      has(p, 'k1')
        ? { text: 'Salonda uzay mekiği gibi bir koltuk var. Telefonunuzda da teslimat mesajı. Bu kimin?', evidence: 'k1', delta: 10 }
        : has(p, 'x1')
          ? { text: 'Salonda uzay mekiği gibi bir koltuk var. Biri de size “Koltuğu biliyorum” yazmış. Bu kimin?', evidence: 'x1', delta: 8 }
          : { text: 'Salonda uzay mekiği gibi bir koltuk var. Işıkları yanıyor. Bu kimin?' },
    options: (p, t) => [
      {
        id: 'ikramiye',
        text: 'Benim. İkramiyem çıkmıştı.',
        judge: () => {
          const claim = 'ikramiye';
          if (has(p, 'fav_sevgi')) return { delta: 28, reply: 'Eşinize ne diyeceğini siz yazmışsınız.', evidence: 'fav_sevgi', claim };
          if (has(p, 'bank')) return { delta: 24, reply: 'İkramiyeyi asansör fonu mu dağıttı?', evidence: 'bank', claim };
          if (p.favor === 'sevgi') return { delta: -12, reply: 'Eşiniz mutfaktan bağırdı: “İKRAMİYE!” Biraz erken bağırdı ama peki.', good: true, claim };
          if (has(p, 's2')) return { delta: -8, reply: 'Eylülde eşinize de öyle yazmışsınız. Tutuyor.', evidence: 's2', good: true, claim };
          return { delta: 8, reply: 'Hangi ikramiye? Neyse, not aldım.', claim };
        },
      },
      {
        id: 'rifat',
        text: 'Bacanağım Rıfat’ın. Bende emanet.',
        judge: () => {
          const claim = 'rifat';
          if (has(p, 'fav_rifat')) return { delta: 28, reply: 'Bunu Rıfat’a on dakika önce siz öğretmişsiniz.', evidence: 'fav_rifat', claim };
          if (has(p, 'p_fatura')) return { delta: 24, reply: 'Faturada Rıfat’ın adı niye Kemal?', evidence: 'p_fatura', claim };
          if (p.favor === 'rifat') return { delta: -14, reply: 'Rıfat’ı aradım. “Benim, bu akşam alıyorum” dedi. Kamyonetle yoldaymış.', good: true, claim };
          return { delta: 14, reply: 'Rıfat’ı aradım. “Ne emaneti?” dedi, sonra kapattı.', claim };
        },
      },
      {
        id: 'ortak',
        text: 'Apartmanın ortak malı. Sığınağa inecek.',
        judge: () => {
          const claim = 'ortak';
          if (has(p, 'p_selfie')) return { delta: 22, reply: 'Ortak mal, öyle mi? Fotoğrafın altına ne yazmışsınız?', evidence: 'p_selfie', claim };
          if (has(p, 'n_tarife')) return { delta: 20, reply: 'Ortak malın tarifesi mi olur? Turbosu da ayrıca ücretliymiş.', evidence: 'n_tarife', claim };
          if (p.favor === 'grup') return { delta: -16, reply: 'Gruba da duyurmuşsunuz. Merdivende sıra oluşmuş, onu soracaktım.', evidence: has(p, 'fav_grup') ? 'fav_grup' : undefined, good: true, claim };
          if (has(p, 'p_kutu')) return { delta: -8, reply: 'Kutunun üstünde yönetimin adı var. Tuhaf ama tutuyor.', evidence: 'p_kutu', good: true, claim };
          return { delta: 12, reply: 'Komşuların bundan haberi var mı?', claim };
        },
      },
    ],
  },
  {
    id: 'kutu',
    when: (p, t) => has(p, 'p_kutu') && !claimed(t, 'ortak'),
    ask: () => ({ text: 'Bir şey takıldı aklıma. Koltuğun kutusunda sizin adınız yok, apartman yönetimi var. Neden?', evidence: 'p_kutu', delta: 4 }),
    options: (p, t) => [
      {
        id: 'indirim',
        text: 'Yönetim adına alınca indirim yapıyorlar.',
        judge: () =>
          has(p, 'p_fatura')
            ? { delta: 10, reply: 'Faturada indirim göremiyorum. Sizin adınızı görüyorum.', evidence: 'p_fatura' }
            : { delta: -5, reply: 'Cimrilik suç değil. Bir ara baktım, değil.', good: true },
      },
      {
        id: 'karisik',
        text: 'Mağaza karıştırmış. Yönetici benim ya.',
        judge: () =>
          has(p, 'k1')
            ? { delta: 10, reply: 'Teslimat mesajında adınızı doğru yazmışlar. Büyük harfle.', evidence: 'k1' }
            : { delta: 2, reply: 'Kolay karışır. Paralar da karışmış.' },
      },
      {
        id: 'parca',
        text: 'O kutudan koltuk çıkmadı. Asansör parçası çıktı.',
        judge: () => {
          if (has(p, 'h5')) return { delta: 16, reply: 'Hikmet Bey o parçanın kol dayama yerini sormuş. Cevap yazmamışsınız.', evidence: 'h5' };
          if (claimed(t, 'gumruk')) return { delta: 16, reply: 'Parça gümrükteydi. Beş dakika önce.' };
          return { delta: 10, reply: 'Parça geldiyse ben neden beş kat yürüdüm?' };
        },
      },
    ],
  },
  {
    id: 'salon',
    when: (_, t) => claimed(t, 'ortak'),
    ask: () => ({ text: 'Herkesin koltuğu yani. Peki neden sizin salonunuzda duruyor?' }),
    options: (p) => [
      {
        id: 'inmedi',
        text: 'Asansör bozuk. Sığınağa indiremedik.',
        judge: () =>
          has(p, 'h3')
            ? { delta: 10, reply: 'Dört adam onu beş kat yukarı taşımış. Aşağısı daha mı uzun?', evidence: 'h3' }
            : { delta: -8, reply: 'Bu akşam duyduğum en mantıklı cümle. Sinirim bozuldu.', good: true },
      },
      {
        id: 'test',
        text: 'Önce ben deniyorum. Güvenlik için.',
        judge: () => ({ delta: 5, reply: 'Üç aydır mı? Epey güvenli olmuştur.' }),
      },
      {
        id: 'haberli',
        text: 'Herkesin haberi var. Gruba bakın.',
        judge: () =>
          p.favor === 'grup'
            ? { delta: -5, reply: 'Komşularınıza sordum. Bu akşam haberleri olmuş. Haber haberdir.', good: true }
            : { delta: 12, reply: 'Komşularınıza sordum. Koltuktan haberleri yok. Dizlerinden var.' },
      },
    ],
  },
  {
    id: 'titresim',
    ask: () => ({ text: 'Nurten Hanım geceleri deprem oluyor sanıyor. Çantasını kapıya koymuş. Gece ikide ne yapıyorsunuz?', evidence: 'g4' }),
    options: (p, t) => [
      {
        id: 'makine',
        text: 'Çamaşır makinesi. Gece tarifesi ucuz.',
        judge: () =>
          has(p, 'v_rifat')
            ? { delta: 20, reply: 'Çamaşır makinesinin turbosu mu var?', evidence: 'v_rifat' }
            : has(p, 'bank_elektrik')
              ? { delta: 8, reply: 'Gece ucuzsa faturanız niye ikiye katlanmış?', evidence: 'bank_elektrik' }
              : { delta: -3, reply: 'Bizde de aynı. Makine salona kadar yürüyor.', good: true },
      },
      {
        id: 'deneme',
        text: 'Koltuğu deniyorum. Bel ağrısı.',
        judge: () => {
          if (claimed(t, 'rifat') && has(p, 'n_liste')) return { delta: 18, reply: 'Alışveriş listenizde koltuğa minder var. Emanete iyi bakıyorsunuz.', evidence: 'n_liste' };
          if (claimed(t, 'rifat')) return { delta: 14, reply: 'Emanet koltuğa her gece mi oturuyorsunuz?' };
          if (claimed(t, 'ortak')) return { delta: 4, reply: 'Komşular adına deniyorsunuz yani. Fedakârlık.' };
          return { delta: 0, reply: 'Belim benim de kötü. Beş kat çıktım.' };
        },
      },
      {
        id: 'musteri',
        text: 'Nurten Hanım’a sorun. O da koltuğa oturdu.',
        judge: () => {
          if (has(p, 'v_nurten')) return { delta: -14, reply: 'Kapının arkasından bir ses geldi: “Doktor tavsiyesiydi!” Deprem çantası konusunu kapatıyorum.', evidence: 'v_nurten', good: true };
          if (has(p, 'r5') && has(p, 'bank_yarisi')) return { delta: 6, reply: 'Oturmuş, evet. Yirmi dakikası 200 lira. Yarısı da sizin hesaba gelmiş.', evidence: 'bank_yarisi' };
          if (has(p, 'r5')) return { delta: -6, reply: 'Yirmi dakikası 200 lira. Şikâyetçi aynı zamanda müşteri yani.', evidence: 'r5', good: true };
          return { delta: 14, reply: 'Nurten Hanım kapının arkasında. “İftira!” dedi. Elinizde bir şey var mı?' };
        },
      },
      {
        id: 'kedi',
        text: 'Kedi yapıyor. Kumandaya basıyor.',
        judge: () => {
          if (has(p, 'v_rifat')) return { delta: 12, reply: 'Bacanağınız “Turboya aldım” diyor. Kedinin sesi değil bu.', evidence: 'v_rifat' };
          if (has(p, 'v_sevgi')) return { delta: -8, reply: 'Eşiniz de aynısını anlatmış. Çorbaya üzüldüm.', evidence: 'v_sevgi', good: true };
          if (has(p, 'p_kedi')) return { delta: -5, reply: 'Fotoğrafta olay yerinde uyuyor. Pişman da görünmüyor.', evidence: 'p_kedi', good: true };
          return { delta: 10, reply: 'Kediye sordum. Yüzüme baktı, gitti.' };
        },
      },
    ],
  },
  {
    id: 'alt_kat',
    ask: (p) => ({ text: 'Hikmet Bey tam altınızda oturuyor. Üçüncü kat sallanıyor, dördüncü kat bana “Ben ağır uyurum” diyor. Sizce neden?', evidence: has(p, 'g8') ? 'g8' : undefined }),
    options: (p) => [
      {
        id: 'sallanmiyor',
        text: 'Demek ki sallanan bir şey yok.',
        judge: () =>
          has(p, 'v_rifat')
            ? { delta: 14, reply: 'Bacanağınız “Bina sallandı” diyor. Sesi de çok mutlu.', evidence: 'v_rifat' }
            : { delta: 3, reply: 'Nurten Hanım’ın avizesi öyle demiyor.' },
      },
      {
        id: 'biliyor',
        text: 'Koltuğu biliyor. Size söylemedi.',
        judge: () => {
          const flag = 'awake';
          if (has(p, 'x5')) return { delta: -5, reply: 'Gece 02.19’da biri size uyuyamadığını yazmış. Turboyu da biliyor. Kim altınızda oturuyorsa artık.', evidence: 'x5', good: true, flag };
          if (has(p, 'v_hikmet')) return { delta: -4, reply: 'Kulağını kapınıza dayayıp on dakika dinlemiş. Ağır uyuyan biri için meraklı adam.', evidence: 'v_hikmet', good: true, flag };
          if (has(p, 'h5')) return { delta: -3, reply: 'Eylülde kol dayama yerini sormuş. Bana üç ay sonra gelmiş.', evidence: 'h5', good: true, flag };
          return { delta: 10, reply: 'Neden saklasın? Bana her şeyi anlattı. Dizinden başladı.' };
        },
      },
      {
        id: 'kulak',
        text: 'Yaşı var. Kulağı iyi duymuyor.',
        judge: () => ({ delta: 6, reply: 'Ben zile basmadan “Geldiler” dedi.' }),
      },
    ],
  },
  {
    id: 'rifat',
    ask: (p) => {
      if (has(p, 'r2')) return { text: 'Rıfat’a yazdığınız şu cümleyi bana bir daha okur musunuz?', evidence: 'r2', delta: 48 };
      if (!has(p, 'r1') || !has(p, 'r3')) return { text: 'Rıfat’la konuşmanızda koca bir boşluk var. Rıfat bu işin neresinde?', delta: 3 };
      return { text: 'Rıfat “Mezara kadar” yazmış. Neyi mezara götürüyor?', evidence: 'r3', delta: 8 };
    },
    options: (p, t) => [
      {
        id: 'saka',
        text: 'Biz öyle şakalaşırız.',
        judge: () => (has(p, 'r2') ? { delta: 8, reply: 'Hikmet Bey gülmedi.' } : { delta: 0, reply: 'Bacanak şakası. Bilirim.' }),
      },
      {
        id: 'sat',
        text: 'Parayı alan Rıfat. Ben onu koruyordum.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'bank')) return { delta: 18, reply: 'Para sizin hesabınızdan geçmiş. Rıfat’ın değil.', evidence: 'bank', flag };
          if (has(p, 'v_rifat')) return { delta: -18, reply: 'Ses kaydında o anlatıyor zaten. “Hayatımın en güzel gecesi” demiş.', evidence: 'v_rifat', good: true, flag };
          if (has(p, 'r5')) return { delta: -12, reply: 'Koltuktan para kazanan da o. Yirmi dakikası 200 lira.', evidence: 'r5', good: true, flag };
          if (claimed(t, 'ikramiye')) return { delta: 16, reply: 'Az önce ikramiyeydi. Karar verin.', flag };
          return { delta: -8, reply: 'Adresini yazın.', flag };
        },
      },
      {
        id: 'mac',
        text: 'Pazar maça gideceğiz, o kadar.',
        judge: () =>
          has(p, 'r4')
            ? { delta: -4, reply: 'Son mesajı da o konuda. Olur.', good: true }
            : { delta: 6, reply: 'Maçla ilgili bir şey göremiyorum. Onu da mı sildiniz?' },
      },
    ],
  },
  {
    id: 'bank_havale',
    when: (p) => has(p, 'bank_havale') || has(p, 's4') || has(p, 's6') || has(p, 'x1'),
    ask: (p) => {
      if (has(p, 'bank_havale')) return { text: 'Üç pazartesi üst üste 2.000 lira göndermişsiniz. Asansöre yok, buna var. Nedir bu?', evidence: 'bank_havale', delta: 4 };
      if (has(p, 's4')) return { text: 'Eşiniz de merak etmiş, ben de ettim. Her pazartesi kime para gidiyor?', evidence: 's4', delta: 4 };
      if (has(p, 's6')) return { text: 'Eşiniz spor salonunu aramış, sizi tanımamışlar. O zaman hangi spor bu?', evidence: 's6', delta: 4 };
      return { text: 'Biri sizden her pazartesi 2.000 lira istemiş. Ödediniz mi?', evidence: 'x1', delta: 4 };
    },
    options: (p) => [
      {
        id: 'spor',
        text: 'Spor salonu.',
        judge: () => {
          if (has(p, 'bank_havale')) return { delta: 14, reply: 'Spor salonunun adı H. Kural mı?', evidence: 'bank_havale' };
          if (has(p, 's6')) return { delta: 12, reply: 'Eşiniz aramış. Sizi tanımıyorlar. Merdiven tanıyor olabilir.', evidence: 's6' };
          if (has(p, 's5') && !has(p, 'x1')) return { delta: -4, reply: 'Eşinize de öyle demişsiniz. Beş kat merdiven yetmiyor demek.', good: true };
          return { delta: 8, reply: 'Hangi salon? Adını hatırlamıyorsunuz. Ben de öyle tahmin etmiştim.' };
        },
      },
      {
        id: 'santaj',
        text: 'Bana şantaj yapıyorlar.',
        judge: () =>
          has(p, 'x1')
            ? { delta: -8, reply: 'Yazmışlar da. Bu artık yalnız sizin meseleniz değil.', evidence: 'x1', good: true, flag: 'blackmail' }
            : { delta: 10, reply: 'Mesaj nerede? Onu da mı sildiniz? İnsan şantajı siler mi?' },
      },
      {
        id: 'ozel',
        text: 'Özel bir konu. Eşim duymasın.',
        judge: () => ({ delta: 8, reply: 'Mutfaktan ses geldi: “Duydum.”' }),
      },
    ],
  },
  {
    id: 'kim',
    when: (_, t) => flagged(t, 'blackmail'),
    ask: (p) => ({ text: 'Bu numara kayıtsız. Sizce kim?', evidence: has(p, 'x3') ? 'x3' : undefined }),
    options: (p, t) => [
      {
        id: 'kim_rifat',
        text: 'Rıfat.',
        judge: () => ({ delta: 10, reply: 'Rıfat’ın sizden para istemesi için mesaj atmasına gerek yok. Anahtarı var.' }),
      },
      {
        id: 'kim_hikmet',
        text: 'Hikmet Bey.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 'bank_havale')) return { delta: -14, reply: 'Alıcı H. Kural. Adını gizlemeyi unutmuş. Emekli memur, açıklama kısmını bile doldurtmuş.', evidence: 'bank_havale', good: true, flag };
          if (has(p, 'g1') && has(p, 'x3')) return { delta: -12, reply: '“Dizlerim bitti.” İkisinde de aynı cümle. Aşağı inince soracağım.', evidence: 'g1', good: true, flag };
          if (flagged(t, 'awake')) return { delta: -8, reply: 'Koltuğu biliyor, uyuyamıyor, bana da söylemiyor. Üçü bir kişide fazla.', good: true, flag };
          return { delta: 10, reply: 'Sizi şikâyet eden adam yani. Ne tesadüf. Gösterecek bir şeyiniz var mı?' };
        },
      },
      {
        id: 'kim_nurten',
        text: 'Nurten Hanım.',
        judge: () => ({ delta: 8, reply: 'Kapının arkasından ses geldi: “Ben o gün kaplıcadaydım!”' }),
      },
    ],
  },
  {
    id: 'neden_bugun',
    when: (_, t) => flagged(t, 'exposed'),
    ask: () => ({ text: 'Diyelim ki Hikmet Bey. Üç ay susmuş, bu akşam polisi aramış. Neden bugün?' }),
    options: (p) => [
      {
        id: 'odemedim',
        text: 'Çünkü bugün pazartesi ve ben ödemedim.',
        judge: () =>
          has(p, 'x4')
            ? { delta: -6, reply: '18.05’te size yazmış, 18.32’de polisi aramış. Yirmi yedi dakika sabretmiş.', evidence: 'x4', good: true }
            : { delta: 6, reply: 'Mantıklı. Ama bunu yalnız sizden duyuyorum.' },
      },
      {
        id: 'dizler',
        text: 'Dizleri dayanamadı.',
        judge: () => ({ delta: 0, reply: 'Dizlere inanıyorum. Haftada 2.000 lira yiyen dizlere inanmıyorum.' }),
      },
      {
        id: 'vicdan',
        text: 'Vicdanı rahat etmedi.',
        judge: () => ({ delta: 8, reply: 'Haftalık ücretle çalışan bir vicdan.' }),
      },
    ],
  },
  {
    id: 'tamir',
    ask: () => ({ text: 'Koltuğu bir kenara koyalım. Aşağı da yürüyerek ineceğim. Bu asansör ne zaman çalışacak?' }),
    options: (p, t) => [
      {
        id: 'iade',
        text: 'Koltuğu iade ediyorum. Parası asansöre gidecek.',
        judge: () => {
          const flag = 'refund';
          if (flagged(t, 'framed')) return { delta: 12, reply: 'Az önce parayı Rıfat almıştı. Şimdi siz mi geri veriyorsunuz?' };
          if (claimed(t, 'rifat')) return { delta: 12, reply: 'Rıfat’ın koltuğunu siz mi iade ediyorsunuz? Ona da haber verin.', evidence: has(p, 'n_iade') ? 'n_iade' : undefined };
          if (t.caughtBy.includes('r2')) return { delta: 4, reply: 'İyi fikir. Rıfat’a o mesajı yazmadan önce daha da iyiydi.', evidence: 'r2' };
          if (!has(p, 'k3')) return { delta: 10, reply: 'Üç ay oturulmuş koltuğu kim geri alır? Bir yerde yazıyor mu?' };
          if (!has(p, 'c1') && !has(p, 'c5')) return { delta: 2, reply: 'İade süresi geçmemiş, tamam. Peki parça nerede? Telefonunuzda parçadan haber yok.', evidence: 'k3' };
          if (has(p, 'n_iade')) return { delta: -14, reply: 'Bunu önceden düşünmüşsünüz. Kutunun üstündeki lambayı bile yazmışsınız. Nurten Hanım’la ben konuşurum.', evidence: 'n_iade', good: true, flag };
          return { delta: -8, reply: 'Sekiz gün var, parça da rafta bekliyor. Asansörcüyü aradım. “Bu hafta mı?” dedi, sesi titredi.', evidence: 'k3', good: true, flag };
        },
      },
      {
        id: 'cemil',
        text: 'Cemil oyalıyor. Ona sorun.',
        judge: () =>
          has(p, 'c3')
            ? { delta: 14, reply: 'Adam “Hangi hafta?” diye sormuş. Bir aydır cevap bekliyor.', evidence: 'c3' }
            : { delta: 8, reply: 'Aradım. Üç aydır kapora bekliyormuş.' },
      },
      {
        id: 'gelince',
        text: 'Parça gelince.',
        judge: () => {
          if (has(p, 'c5')) return { delta: 14, reply: 'Parça gelmiş. Üstünde çay duruyor.', evidence: 'c5' };
          if (has(p, 'c1')) return { delta: 14, reply: 'Parça gelmiş. Gebze’de, rafta.', evidence: 'c1' };
          if (claimed(t, 'gumruk') && has(p, 'p_asansor')) return { delta: -4, reply: 'Kapıdaki kâğıt da öyle diyor. El yazısı sizin ama öyle diyor.', evidence: 'p_asansor', good: true };
          return { delta: 6, reply: 'Nereden gelince?' };
        },
      },
      {
        id: 'kalp',
        text: 'Merdiven kalbe iyi gelir.',
        judge: () =>
          has(p, 'n_bahane')
            ? { delta: 14, reply: 'Listenizde beş numara. Ben de beşinci katta okuyorum.', evidence: 'n_bahane' }
            : { delta: 4, reply: 'Benimki üçüncü katta kaldı.' },
      },
    ],
  },
  {
    id: 'son',
    ask: () => ({ text: 'Son kez soruyorum. Aşağıda on dört kişi cevap bekliyor. Bu parayı kim yedi?' }),
    options: (p, t) => [
      {
        id: 'arkasinda',
        text: 'Anlattığım gibi. Sözümün arkasındayım.',
        judge: () => {
          const stories = new Set(t.claims.filter((c) => c !== 'gumruk' && c !== 'hesap')).size;
          const lied = claimed(t, 'gumruk') || claimed(t, 'hesap');
          if (stories === 1 && !lied) return { delta: -6, reply: 'Baştan beri aynı şeyi söylediniz.', good: true };
          return { delta: 12, reply: 'Hangisinin arkasındasınız? Anlattıklarınız birbirini tutmuyor.' };
        },
      },
      {
        id: 'hikmet',
        text: 'Hikmet Bey yöneticilik istiyor. Her şey bundan.',
        judge: () =>
          has(p, 'g3')
            ? { delta: -9, reply: 'Grupta adaylığını açıklamış, evet. Kendisine de soracağım.', evidence: 'g3', good: true }
            : { delta: 12, reply: 'Böyle bir şey göremiyorum. Komşunuza iftira atıyorsunuz.' },
      },
      {
        id: 'ilk',
        text: 'Kasadan ilk alan ben değilim. 36.000 lirayı Hikmet Bey’e sorun.',
        judge: () => {
          const n = proofs(p, t);
          const evidence = has(p, 'c4') ? 'c4' : has(p, 'p_defter') ? 'p_defter' : undefined;
          if (n >= 3 && t.caughtBy.includes('r2')) return { delta: -12, reply: 'Hepsi dördüncü kata çıkıyor. Ama Rıfat’a yazdığınız cümle de beşinci katta duruyor.', evidence, good: true, flag: 'turned' };
          if (n >= 3) return { delta: -30, reply: 'Hepsini yan yana koyunca tek bir kapıya çıkıyor. Dördüncü kata.', evidence, good: true, flag: 'turned' };
          if (has(p, 'fav_cemil')) return { delta: 8, reply: 'Asansörcüye benden önce siz yazmışsınız. Tanığımı bana bıraksaydınız.', evidence: 'fav_cemil' };
          if (n === 2) return { delta: -6, reply: 'İki şey aynı yeri gösteriyor ama yetmez. Yine de not aldım.', evidence, good: true };
          return { delta: 16, reply: 'Büyük laf. Arkasında bir şey yok.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  yirttin: {
    title: 'Yırttın',
    body: 'Komiser Selma beş katı geri indi. Hikmet Bey yarın yine arayacak, ama bu gece koltuk senin. Turboya alma.',
  },
  karakol: {
    title: 'Karakola gidiyorsun',
    bad: true,
    body: 'Beş katı kelepçeyle indin. Asansör çalışsaydı kimse görmeyecekti. Koltuğu delil diye götürdüler, dört memur taşıdı.',
  },
  bacanak: {
    title: 'Suç bacanağa kaldı',
    body: 'Rıfat’ı pijamayla aldılar. Giderken “Mezara kadar demiştim” diye bağırdı. Pazar günü maça yalnız gidiyorsun.',
  },
  ortak: {
    title: 'Koltuk halkın oldu',
    body: 'Koltuk sığınağa indi. Nurten Hanım nöbet listesi astı. Sana salı günleri 06.00 ile 06.10 arası düştü.',
  },
  iade: {
    title: 'Asansör çalıştı',
    body: 'Koltuk geri gitti, Cemil parçayı ertesi sabah taktı. Komiser Selma dosyayı kapatmak için bir kez binmek istedi. İkiyle üç arasında kaldı. Hikmet Bey’le birlikte.',
  },
  hikmet: {
    title: 'Asıl defter açıldı',
    body: 'Hikmet Bey’in evinden 36.000 lira ve yepyeni bir diz masaj aleti çıktı. Komiser Selma koltuğu sormayı unuttu. Kapıda durdu, sonra geri dönüp not aldı.',
  },
  ikisi: {
    title: 'İki suçlu, bir asansör',
    body: 'Sen 84.000’i anlattın, Hikmet Bey 36.000’i. Asansör yapılana kadar komşuların alışverişini beşinci kata ikiniz taşıyorsunuz. Dizleriniz bitti.',
  },
  itiraf: {
    title: 'Doğruyu söyledin',
    body: 'Koltuk satıldı, Cemil parçayı ertesi gün taktı. Yeni yönetici Hikmet Bey. Asansörde seninle karşılaşınca merdiveni kullanıyor.',
  },
};

export const asansor: CaseFile = {
  id: 'asansor',
  title: 'Asansör Parası',
  teaser: 'Yönetici sensin, para sende değil. Koltuk salonda.',
  intro: [
    'Apartman yöneticisi Kemal’sin. Asansörün tamir parasıyla kendine masaj koltuğu aldın. Üstelik kasadan ilk alan sen değilsin. Biri polisi aradı.',
    'Asansör bozuk olduğu için beş katı yürüyerek çıkıyorlar. O sırada telefonundaki delilleri ayıkla. Hepsini silersen de anlarlar.',
  ],
  owner: 'Kemal’in telefonu',
  clock: '18.40',
  arrival: { steps: 5, at: 'Polis {n}. katta', waiting: 'Polis aşağıda bekliyor', delay: 'Nurten Hanım polise çay verdi', late: 'Süren doldu. Telefon elinde, koltuk salonda.' },
  threads, photos, notes, voices, balance: '212 TL', bank, favors, live, evidence, questions: withLive(questions, live), endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'ikisi' : 'itiraf';
    if (t.suspicion >= ARREST_AT) return 'karakol';
    if (flagged(t, 'turned')) return 'hikmet';
    // A written confession she has read cannot be talked away; only a bigger thief distracts her.
    if (t.caughtBy.includes('r2')) return 'karakol';
    if (flagged(t, 'framed')) return 'bacanak';
    if (flagged(t, 'refund')) return 'iade';
    if (claimed(t, 'ortak')) return 'ortak';
    return 'yirttin';
  },
};
