import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'grup',
    name: 'Dörtköşe Karton, 8. Kat',
    sub: '26 kişi',
    group: true,
    color: '#3F55E0',
    messages: [
      { id: 'g1', from: 'Necati Bey, Muhasebe', text: 'Arkadaşlar, sandıktan 38 oy çıktı. Biz 26 kişiyiz. Muhasebeciyim, bunu bilip uyuyamam.', time: 'Pzt 09.12' },
      { id: 'g2', from: 'ben', text: 'Bazı arkadaşlar uzaktan oy kullandı Necati Bey. Telefonla.', time: 'Pzt 09.40' },
      { id: 'g3', from: 'Necati Bey, Muhasebe', text: 'Rahmi Usta da kullanmış. Altı yıl önce emekli oldu, köyde keçi bakıyor.', time: 'Pzt 09.44' },
      { id: 'g7', from: 'Necati Bey, Muhasebe', text: 'Ben 13 oy aldım. On dokuz yıldır ikinciyim. On dokuz hediye çekim var, lokanta kapandı.', time: 'Pzt 09.45' },
      { id: 'g6', from: 'Berrin Hanım, İK', text: 'Uzatmayalım. Sonuç açıklandı, liste bende, konu kapandı.', time: 'Pzt 09.50' },
      { id: 'g4', from: 'Şükran, Satış', text: 'Mutfaktaki lazanyam 8 Aralık gecesi yenmiş. Kabın üstünde adım yazıyordu. Bir haftadır bekliyorum.', time: 'Sal 12.35' },
      { id: 'g8', from: 'Necati Bey, Muhasebe', text: 'Güvenlikten kapı kayıtlarını aldım, dört klasör. Can Yazıcı dört yıldır ne girmiş ne çıkmış.', time: 'Çar 17.05' },
      { id: 'g9', from: 'Şükran, Satış', text: 'Girişteki saksıya İK’dan doğum günü kartı gelmiş. “İyi ki doğdun Fikret” yazıyor.', time: 'Dün 10.10' },
      { id: 'g5', from: 'Necati Bey, Muhasebe', text: 'Polisi aradım. Onlar gelmeden pastayı kesmeyelim, delil olabilir.', time: '18.32' },
    ],
  },
  {
    id: 'efe',
    name: 'Stajyer Efe',
    sub: 'çevrimiçi',
    color: '#C46A3B',
    messages: [
      { id: 'e1', from: 'Stajyer Efe', text: 'Abi 12 pusulayı da kutuya attım. Güvenliğe kargo dedim.', time: '9 Ara' },
      { id: 'e2', from: 'ben', text: 'Kimseye söyleme, on ikisini de ben doldurdum.', time: '9 Ara' },
      { id: 'e3', from: 'Stajyer Efe', text: 'Tamam abi. Staj defterime “Arşiv” yazdım.', time: '9 Ara' },
      { id: 'e5', from: 'Stajyer Efe', text: 'Yılbaşı çekilişinde bana Can Yazıcı çıktı. Masasını buldum abi, orada yazıcı var.', time: 'Sal 11.20' },
      { id: 'e6', from: 'Stajyer Efe', text: 'Abi güvenlik o kargoyu kim teslim aldı diye sordu. Suna Sebil dedim. İmzasını da attım.', time: 'Çar 09.40' },
      { id: 'e4', from: 'Stajyer Efe', text: 'Abi otoparkta oturuyorsun diye herkes camdan bakıyor. Montunu al bari.', time: 'Dün 13.20' },
    ],
  },
  {
    id: 'berrin',
    name: 'Berrin Hanım, İK',
    sub: 'yıllık izinde',
    color: '#A8506B',
    messages: [
      { id: 'h1', from: 'Berrin Hanım, İK', text: 'Tarık, personel listesi ekte, 38 kişi. Oyları sen say. Sen soru sormazsın.', time: '3 Ara' },
      { id: 'h2', from: 'ben', text: 'Berrin Hanım, Can Yazıcı kim? Hiç görmedim.', time: '4 Ara' },
      { id: 'h3', from: 'Berrin Hanım, İK', text: 'Köşedeki bölmede oturur. Utangaçtır, karıştırma.', time: '4 Ara' },
      { id: 'h4', from: 'Berrin Hanım, İK', text: 'Necati Bey’e listeyi gösterme. Otopark yerini seviyorsun, değil mi?', time: 'Çar 10.15' },
      { id: 'h6', from: 'Berrin Hanım, İK', text: 'Ocakta bir kadro açılıyor. Görevi yok, kapı kartı yok, maaşı var. Utangaç mısın?', time: 'Dün 16.20' },
      { id: 'h7', from: 'ben', text: 'Ne kadar utangaç olmam lazım?', time: 'Dün 16.21' },
      { id: 'h8', from: 'Berrin Hanım, İK', text: 'Dört yıl kimse görmeyecek kadar.', time: 'Dün 16.24' },
      { id: 'h5', from: 'Berrin Hanım, İK', text: 'Polis geliyormuş. Ben yıllık izindeyim.', time: '18.34' },
    ],
  },
  {
    id: 'rahmi',
    name: 'Rahmi Usta (emekli)',
    sub: 'son görülme 17.55',
    color: '#5B6C8F',
    messages: [
      { id: 'r1', from: 'Rahmi Usta (emekli)', text: 'Evladım, sistemde hâlâ sizde çalışıyor görünüyorum. Maaşım da her ay yatıyormuş. Bana gelmedi. Kime yatıyor?', time: '2 Ara' },
      { id: 'r2', from: 'ben', text: 'Berrin Hanım’a sorarım Rahmi Usta.', time: '2 Ara' },
      { id: 'r3', from: 'Rahmi Usta (emekli)', text: 'Yılın çalışanı için oy kullanmışım, öyle diyorlar. Kime verdim?', time: 'Sal 16.05' },
    ],
  },
  {
    id: 'kupa',
    name: 'KUPACIM',
    sub: 'işletme',
    color: '#7A6A52',
    messages: [
      { id: 'k1', from: 'KUPACIM', text: 'Sayın TARIK BAL, “YILIN ÇALIŞANI TARIK” baskılı iki litrelik kupanız hazır.', time: '5 Ara' },
      { id: 'k2', from: 'KUPACIM', text: 'Kişiye özel ürünlerde iade yoktur. Kazanamasanız da.', time: '5 Ara' },
    ],
  },
  {
    id: 'galeri',
    name: 'Ferhat Oto Galeri',
    sub: 'işletme',
    color: '#8C4A3A',
    messages: [
      { id: 'f1', from: 'Ferhat Oto Galeri', text: 'Arabayı ayın on ikisine kadar tutarım abi. O güne kadar ne değişecek?', time: '4 Ara' },
      { id: 'f2', from: 'ben', text: 'Ayın onunda elime 50.000 geçecek.', time: '4 Ara' },
      { id: 'f3', from: 'Ferhat Oto Galeri', text: 'Peşinat geldi abi, hayırlı olsun. Gelirken ehliyetini getir.', time: '12 Ara' },
      { id: 'f4', from: 'ben', text: 'Önce ehliyeti alayım.', time: '12 Ara' },
    ],
  },
  {
    id: 'annem',
    name: 'Annem',
    sub: 'balkonda',
    color: '#3B4550',
    messages: [
      { id: 'm1', from: 'Annem', text: 'Yılın çalışanı olmuşsun! Bütün apartmana söyledim. Zehra’nın oğlu ayın çalışanı bile olamamış.', time: '10 Ara' },
      { id: 'm2', from: 'ben', text: 'Abartma anne. Ofis beni seviyor, o kadar.', time: '10 Ara' },
      { id: 'm3', from: 'Annem', text: 'Araban yok, otoparkı ne yapacaksın?', time: '11 Ara' },
      { id: 'm4', from: 'ben', text: 'Oturuyorum anne.', time: '11 Ara' },
      { id: 'm5', from: 'Annem', text: 'Sana kaç kişi oy verdi? Hepsine teşekkür kartı yazacaksın.', time: '14 Ara' },
      { id: 'm6', from: 'ben', text: 'On dört anne. On ikisine ben söylerim.', time: '14 Ara' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_otopark', title: 'Benim yerim', detail: '11 Aralık. Yılın Çalışanı tabelasının önünde katlanır sandalyen. Altına “Kimseye yer vermem” yazmışsın.' },
  { id: 'p_pusula', title: 'Son on iki', detail: '8 Aralık, 23.52. On iki pusula, on iki isim, tek mor kalem.' },
  { id: 'p_kupa', title: 'Kupa geldi', detail: '5 Aralık. İki litrelik kupa: “YILIN ÇALIŞANI TARIK”. Sonuç 9 Aralık’ta açıklandı.' },
  { id: 'p_yazici', title: 'Köşedeki bölme', detail: '15 Aralık. Masanın isimliğinde “Can Yazıcı” yazıyor. Masada yalnız bir yazıcı var.' },
  { id: 'p_lazanya', title: 'Gece yemeği', detail: '8 Aralık, 23.58. Kapakta “ŞÜKRAN’IN. DOKUNMA!” yazıyor. Kap boş.' },
  { id: 'p_pasta', title: 'Pasta', detail: 'Bugün. Üstünde “TEBRİKLER 8. KAT” yazıyor. Adın sığmamış.' },
];

const notes: Note[] = [
  { id: 'n_tablo', title: 'Oy tablosu', body: 'Necati Bey: 13\nŞükran: 11\nBen: 2\nGereken: 12\nListede tanımadığım: 12\nKısmet.' },
  { id: 'n_konusma', title: 'Ödül konuşması', body: '1. Şaşır\n2. “Hiç beklemiyordum” de\n3. Necati Bey’e bakma\n4. Oyları kim saydı derlerse öksür' },
  { id: 'n_liste', title: 'Bu insanlar kim?', body: 'Can Yazıcı: masasında yazıcı var\nFikret Saksı: girişteki saksı\nSuna Sebil: su sebili\nKalan dokuzu yıllar önce ayrılmış.\nHepsine her ay maaş yatıyor. Kime sorsam oyları da sorar.' },
  { id: 'n_mektup', title: 'Necati Bey’e mektup', body: 'Sayın Necati Bey,\nÖdül sizin hakkınız.\nPara da sizin hakkınız.\nOtoparkı konuşuruz.' },
  { id: 'n_kart', title: 'Teşekkür kartı', body: 'Sevgili Can,\nOyun için teşekkürler.\nSensiz çıktı alamazdık.' },
  { id: 'n_hayalet', title: 'Berrin Hanım’ın teklifi', body: 'Artı: maaş devam\nArtı: toplantı yok\nEksi: otopark yok\nEksi: ben yokum' },
];

const voices: Voice[] = [
  { id: 'v_efe', from: 'Stajyer Efe', length: '0.12', text: '“Abi yazıcı kayıt tutuyormuş. 8 Aralık, 23.40, on iki boş pusula, altında senin adın. Fişini çektim. Takınca bir daha yazdı.”' },
  { id: 'v_berrin', from: 'Berrin Hanım, İK', length: '0.13', text: '“Tarıkcığım, ocakta iki kişi daha işe alıyorum. Göremezsen şaşırma. Biri Klima Bey, öbürünün adını daha düşünüyorum.”' },
  { id: 'v_anne', from: 'Annem', length: '0.09', text: '“Oğlum, sana oy verenlere tek tek teşekkür et. Evlerine git gerekirse. Ayıp olmasın.”' },
  { id: 'v_necati', from: 'Necati Bey, Muhasebe', length: '0.14', text: '“Tarık, ben Necati. Pastanın köşe parçasını sana ayırdım. On iki pusulayı da büyütüp evin duvarına astım. Hafta sonum boştu.”' },
];

const bank: BankRow[] = [
  { id: 'a1', date: '5 Ara', title: 'KUPACIM', note: 'İki litrelik kupa', amount: '−1.200' },
  { id: 'a7', date: '7 Ara', title: 'KIRTASİYE DÜNYASI', note: 'Mor kalem, on ikili paket', amount: '−240' },
  { id: 'a2', date: '10 Ara', title: 'DÖRTKÖŞE KARTON A.Ş.', note: 'Yılın çalışanı ödülü', amount: '+50.000' },
  { id: 'a3', date: '11 Ara', title: 'BAHÇE DÜNYASI', note: 'Katlanır sandalye, şemsiye', amount: '−2.400' },
  { id: 'a4', date: '12 Ara', title: 'FERHAT OTO GALERİ', note: 'Araba peşinatı', amount: '−45.000' },
  { id: 'a8', date: '15 Ara', title: 'KIRTASİYE DÜNYASI', note: 'Teşekkür kartı, on ikili paket', amount: '−180' },
  { id: 'a5', date: '16 Ara', title: 'CAN YAZICI', note: 'Açıklama: teşekkür', amount: '+3.000' },
  { id: 'a6', date: '17 Ara', title: 'CAN YAZICI', note: 'Açıklama: tekrar teşekkür', amount: '+3.000' },
];

const live: Live[] = [
  {
    id: 'new_annem', thread: 'annem', from: 'Annem',
    text: 'Komşular arabanın rengini soruyor. “Zevkli” dedim. Ne renk?',
    answers: [
      { id: 'new_annem_a', text: 'Beyaz anne. Geçen ay seçtim.', reads: [
        { question: 'oy', option: 'sevilen', delta: 14, reply: 'Şaşırmışsınız. Arabayı geçen ay seçmişsiniz. Oylama bu aydı.' },
        { question: 'araba', option: 'guven', delta: 12, reply: 'Rengini bile geçen ay seçmişsiniz. İnanç değil bu, sipariş.' },
      ] },
      { id: 'new_annem_b', text: 'Ne arabası anne?', reads: [
        { question: 'oy', option: 'sevilen', delta: -4, reply: 'Annenize “Ne arabası?” yazmışsınız. Siz gerçekten kolay şaşırıyorsunuz.', good: true },
        { question: 'araba', option: 'anneme', delta: -7, reply: '“Ne arabası anne?” Sürprizi iyi saklamışsınız. Umarım ben bozmam.', good: true },
      ] },
    ],
  },
  {
    id: 'new_efe', thread: 'efe', from: 'Stajyer Efe',
    text: 'Abi polis oy sandığını sordu. Hangisini göstereyim?',
    reads: [
      { question: 'oy', option: 'sayim', delta: 16, reply: 'Stajyeriniz bana hangi sandığı göstereceğini sormuş. Siz hangisini iki kere saydınız?' },
    ],
    answers: [
      { id: 'new_efe_a', text: 'Tek sandık var Efe.', reads: [
        { question: 'efe', option: 'egitim', delta: -6, reply: '“Tek sandık var Efe.” Dersin özeti bu. Çocuk not alıyordu.', good: true },
        { question: 'oy', option: 'sayim', delta: -3, reply: 'Stajyere “Tek sandık var” yazmışsınız. Tek sandık iki kere sayılabilir, evet.', good: true },
      ] },
      { id: 'new_efe_b', text: 'Dolaptakini gösterme.', reads: [
        { question: 'efe', option: 'egitim', delta: 14, reply: '“Dolaptakini gösterme.” Eğitimin kaçıncı haftasıydı bu?' },
        { question: 'oy', option: 'sayim', delta: 18, reply: 'İki kere saymamışsınız, iki sandık saymışsınız. Biri dolaptaymış.' },
        { question: 'oy', option: 'liste', delta: 10, reply: 'Listeyi bırakalım. Dolaptaki sandıktan başlayalım.' },
      ] },
    ],
  },
  {
    id: 'new_berrin', thread: 'berrin', from: 'Berrin Hanım, İK',
    text: 'Can Yazıcı bugün raporlu. Soran olursa siz de öyle biliyorsunuz.',
    reads: [
      { question: 'kayit', option: 'ik', delta: -4, reply: 'Berrin Hanım size az önce Can Yazıcı’nın raporlu olduğunu yazmış. İzindeyken. Soracağım.', good: true },
    ],
    answers: [
      { id: 'new_berrin_a', text: 'Geçmiş olsun, selam söyleyin.', reads: [
        { question: 'kalem', option: 'yazici', delta: -6, reply: 'Can Yazıcı’ya geçmiş olsun demişsiniz. Yok birine denmez bu. Raporunu isteyeceğim.', good: true },
        { question: 'kim', option: 'kim_hayalet', delta: 12, reply: 'Az önce geçmiş olsun dediğiniz kişi mi yok?' },
      ] },
      { id: 'new_berrin_b', text: 'Nesi var, kâğıt mı sıkışmış?', reads: [
        { question: 'kalem', option: 'yazici', delta: 17, reply: 'Hastalığını sorarken “Kâğıt mı sıkışmış?” demişsiniz. Teşhis doğruysa pusulayı o yazmadı.' },
        { question: 'kim', option: 'kim_hayalet', delta: -13, reply: '“Kâğıt mı sıkışmış?” diye sormuşsunuz. Berrin Hanım cevap vermemiş. Sıkışan o.', good: true },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  rahmi: { sent: 'Rahmi Usta, soran olursa oyunu bana telefonla verdin.', replyFrom: 'Rahmi Usta (emekli)', reply: 'Verdim say evladım. Kazandık mı bari?' },
  berrin: { sent: 'Berrin Hanım, Can Yazıcı’yı soran olursa izinde deyin.', replyFrom: 'Berrin Hanım, İK', reply: 'İzinde. Ben de izindeyim.' },
  grup: { sent: 'Müjde! Ödülü bütün katla paylaşıyorum. Otopark da sırayla.', replyFrom: 'Şükran, Satış', reply: 'Cumaları ben alırım. Lazanya konusu kapanmadı.' },
  efe: { sent: 'Efe, polis sorarsa Can Yazıcı’nın masasını göster.', replyFrom: 'Stajyer Efe', reply: 'Gösteririm abi. Fikret Saksı’nın bordrosunu da buldum. Saksının altındaydı.' },
};

/** What the officer reads out when a kept item comes up. */
const evidence: CaseFile['evidence'] = {
  g2: { where: 'Ofis grubu', text: '“Bazı arkadaşlar uzaktan oy kullandı.”' },
  g3: { where: 'Ofis grubu', text: '“Rahmi Usta da kullanmış. Köyde keçi bakıyor.” Necati Bey' },
  g4: { where: 'Ofis grubu', text: '“Lazanyam 8 Aralık gecesi yenmiş.” Şükran' },
  g7: { where: 'Ofis grubu', text: '“On dokuz yıldır ikinciyim.” Necati Bey' },
  g6: { where: 'Ofis grubu', text: '“Liste bende, konu kapandı.” Berrin Hanım' },
  g8: { where: 'Ofis grubu', text: '“Can Yazıcı dört yıldır ne girmiş ne çıkmış.” Necati Bey' },
  g9: { where: 'Ofis grubu', text: '“Girişteki saksıya İK’dan doğum günü kartı gelmiş.” Şükran' },
  e1: { where: 'Stajyer Efe', text: '“12 pusulayı da kutuya attım. Güvenliğe kargo dedim.”' },
  e2: { where: 'Efe’ye mesajın', text: '“Kimseye söyleme, on ikisini de ben doldurdum.”' },
  e4: { where: 'Stajyer Efe', text: '“Montunu al bari.”' },
  e5: { where: 'Stajyer Efe', text: '“Masasını buldum abi, orada yazıcı var.”' },
  e6: { where: 'Stajyer Efe', text: '“Suna Sebil dedim. İmzasını da attım.”' },
  h1: { where: 'Berrin Hanım, İK', text: '“Personel listesi ekte, 38 kişi. Oyları sen say.”' },
  h2: { where: 'Berrin Hanım’a mesajın', text: '“Can Yazıcı kim? Hiç görmedim.”' },
  h3: { where: 'Berrin Hanım, İK', text: '“Utangaçtır, karıştırma.”' },
  h4: { where: 'Berrin Hanım, İK', text: '“Otopark yerini seviyorsun, değil mi?”' },
  h5: { where: 'Berrin Hanım, İK', text: '“Polis geliyormuş. Ben yıllık izindeyim.”' },
  h6: { where: 'Berrin Hanım, İK', text: '“Görevi yok, kapı kartı yok, maaşı var.”' },
  h7: { where: 'Berrin Hanım’a mesajın', text: '“Ne kadar utangaç olmam lazım?”' },
  r1: { where: 'Rahmi Usta (emekli)', text: '“Maaşım da her ay yatıyormuş. Bana gelmedi.”' },
  r2: { where: 'Rahmi Usta’ya mesajın', text: '“Berrin Hanım’a sorarım.”' },
  r3: { where: 'Rahmi Usta (emekli)', text: '“Oy kullanmışım, öyle diyorlar. Kime verdim?”' },
  k1: { where: 'KUPACIM, 5 Aralık', text: '“YILIN ÇALIŞANI TARIK” baskılı kupanız hazır.' },
  k2: { where: 'KUPACIM, 5 Aralık', text: '“İade yoktur. Kazanamasanız da.”' },
  f2: { where: 'Galeriye mesajın, 4 Aralık', text: '“Ayın onunda elime 50.000 geçecek.”' },
  f4: { where: 'Galeriye mesajın', text: '“Önce ehliyeti alayım.”' },
  m1: { where: 'Annem', text: '“Bütün apartmana söyledim.”' },
  m3: { where: 'Annem', text: '“Araban yok, otoparkı ne yapacaksın?”' },
  m6: { where: 'Annene mesajın', text: '“On ikisine ben söylerim.”' },
  p_otopark: { where: 'Fotoğraflar', text: '“Kimseye yer vermem.”' },
  p_pusula: { where: 'Fotoğraflar', text: 'On iki pusula, tek mor kalem. 8 Aralık, 23.52' },
  p_kupa: { where: 'Fotoğraflar', text: 'Kupanın fotoğrafı. 5 Aralık' },
  p_yazici: { where: 'Fotoğraflar', text: 'İsimlikte “Can Yazıcı”, masada yazıcı' },
  p_lazanya: { where: 'Fotoğraflar', text: '“ŞÜKRAN’IN. DOKUNMA!” 8 Aralık, 23.58' },
  p_pasta: { where: 'Fotoğraflar', text: 'Pastanın üstü: “TEBRİKLER 8. KAT”' },
  n_tablo: { where: 'Notlar', text: '“Gereken: 12. Listede tanımadığım: 12. Kısmet.”' },
  n_konusma: { where: 'Notlar', text: '“Ödül konuşması: 1. Şaşır”' },
  n_liste: { where: 'Notlar', text: '“Fikret Saksı: girişteki saksı. Suna Sebil: su sebili.”' },
  n_mektup: { where: 'Notlar', text: '“Sayın Necati Bey, ödül sizin hakkınız.”' },
  n_kart: { where: 'Notlar', text: '“Sevgili Can, oyun için teşekkürler.”' },
  n_hayalet: { where: 'Notlar', text: '“Artı: toplantı yok. Eksi: ben yokum.”' },
  v_efe: { where: 'Efe’nin sesli mesajı', text: '“Yazıcı kayıt tutuyormuş. On iki boş pusula, altında senin adın.”' },
  v_berrin: { where: 'Berrin Hanım’ın sesli mesajı', text: '“İki kişi daha işe alıyorum. Göremezsen şaşırma.”' },
  v_anne: { where: 'Annenin sesli mesajı', text: '“Sana oy verenlere tek tek teşekkür et.”' },
  v_necati: { where: 'Necati Bey’in sesli mesajı', text: '“On iki pusulayı büyütüp evin duvarına astım.”' },
  bank: { where: 'Banka', text: '5 Aralık, KUPACIM. İki litrelik kupa: 1.200 TL' },
  bank_yazici: { where: 'Banka', text: 'İki havale, 3.000’er TL. Gönderen: CAN YAZICI' },
  bank_araba: { where: 'Banka', text: '10 Aralık ödül: +50.000. 12 Aralık FERHAT OTO GALERİ: −45.000' },
  bank_kalem: { where: 'Banka', text: '7 Aralık, KIRTASİYE DÜNYASI. Mor kalem, on ikili paket' },
  bank_kart: { where: 'Banka', text: '15 Aralık, KIRTASİYE DÜNYASI. Teşekkür kartı, on ikili paket' },
  bank_sandalye: { where: 'Banka', text: '11 Aralık, BAHÇE DÜNYASI. Katlanır sandalye, şemsiye' },
  fav_rahmi: { where: 'Rahmi Usta’ya mesajın, az önce', text: '“Soran olursa oyunu bana telefonla verdin.”' },
  fav_berrin: { where: 'Berrin Hanım’a mesajın, az önce', text: '“Can Yazıcı’yı soran olursa izinde deyin.”' },
  fav_grup: { where: 'Ofis grubu, az önce', text: '“Ödülü bütün katla paylaşıyorum.”' },
  fav_efe: { where: 'Efe’ye mesajın, az önce', text: '“Polis sorarsa Can Yazıcı’nın masasını göster.”' },
  new_annem: { where: 'Annen, az önce', text: '“Komşular arabanın rengini soruyor. ‘Zevkli’ dedim. Ne renk?”' },
  new_annem_a: { where: 'Annene mesajın, az önce', text: '“Beyaz anne. Geçen ay seçtim.”' },
  new_annem_b: { where: 'Annene mesajın, az önce', text: '“Ne arabası anne?”' },
  new_efe: { where: 'Stajyer Efe, az önce', text: '“Abi polis oy sandığını sordu. Hangisini göstereyim?”' },
  new_efe_a: { where: 'Efe’ye mesajın, az önce', text: '“Tek sandık var Efe.”' },
  new_efe_b: { where: 'Efe’ye mesajın, az önce', text: '“Dolaptakini gösterme.”' },
  new_berrin: { where: 'Berrin Hanım, az önce', text: '“Can Yazıcı bugün raporlu. Soran olursa siz de öyle biliyorsunuz.”' },
  new_berrin_a: { where: 'Berrin Hanım’a mesajın, az önce', text: '“Geçmiş olsun, selam söyleyin.”' },
  new_berrin_b: { where: 'Berrin Hanım’a mesajın, az önce', text: '“Nesi var, kâğıt mı sıkışmış?”' },
};

/** Independent signs that someone has been paying people who aren't there. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'r1'), has(p, 'v_berrin'), flagged(t, 'exposed'), flagged(t, 'offer'), p.favor === 'efe'].filter(Boolean).length;

const GROUP = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9'];

const confess: Option = {
  id: 'itiraf',
  text: 'Ben yaptım. On iki oyu ben yazdım.',
  judge: (p) =>
    has(p, 'n_mektup')
      ? { delta: -20, reply: 'Necati Bey’e mektup da yazmışsınız. Otopark kısmı zayıf ama niyet var.', evidence: 'n_mektup', good: true, confess: true }
      : { delta: 0, reply: 'Sekiz kat çıktım, sonunda doğru söyleyen birini buldum.', confess: true },
};

const questions: Question[] = [
  {
    id: 'telefon',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 26)
        return { text: 'Asansör her katta durdu, sabrım az. Telefonunuz kutudan yeni çıkmış gibi. Bu akşam {n} şey silmişsiniz. Neden?', n, delta: 42 };
      if (GROUP.some((id) => !has(p, id)))
        return { text: 'Asansör her katta durdu, sabrım az. Ofis grubundan mesaj silmişsiniz. Necati Bey hepsinin çıktısını almış, delmiş, dosyalamış. Ne sildiniz?', delta: 18 };
      if (n > 0) return { text: 'Asansör her katta durdu, sabrım az. “Son silinenler: {n} öğe.” Hepsi bu akşam. Ne sildiniz?', n };
      return { text: 'Asansör her katta durdu, siz de hiçbir şey silmemişsiniz. Ya çok dürüstsünüz ya da toplantıdaydınız. Hangisi?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'durust', text: 'Saklayacak bir şeyim yok.', judge: () => ({ delta: -5, reply: 'Yılın çalışanından da bu beklenir. Bakalım.' }) },
            { id: 'toplanti', text: 'Toplantıdaydım.', judge: () => ({ delta: 3, reply: 'Geçmiş olsun.' }) },
          ]
        : [
            {
              id: 'yer',
              text: 'Telefonda yer kalmamıştı.',
              judge: () =>
                p.deleted.length >= 8
                  ? { delta: 10, reply: 'Kupanız da iki litre. Size hiçbir şey yetmiyor.' }
                  : { delta: 0, reply: 'Olabilir. Benimki de tutanak fotoğrafı dolu.' },
            },
            {
              id: 'yok',
              text: 'Hiçbir şey silmedim.',
              judge: () => ({ delta: 18, reply: 'Sayı ekranda yazıyor Tarık Bey. Oyları da böyle mi saydınız?' }),
            },
            {
              id: 'surpriz',
              text: 'Anneme sürpriz hazırlıyorum, onları sildim.',
              judge: () =>
                has(p, 'm1') && has(p, 'm2')
                  ? { delta: -5, reply: 'Annenizle yazışmanız yerinde duruyor. Peki, inandım.', good: true }
                  : { delta: 12, reply: 'Annenizle yazışmanızı da silmişsiniz. Kadın santrali aradı, sizi soruyor.' },
            },
          ],
  },
  {
    id: 'oy',
    ask: () => ({ text: 'Bu katta 26 kişi çalışıyor. Sandıktan 38 oy çıkmış. Bana bunu anlatır mısınız?' }),
    options: (p) => [
      {
        id: 'uzaktan',
        text: 'On iki arkadaş uzaktan çalışıyor.',
        judge: () => {
          const claim = 'uzaktan';
          if (has(p, 'n_tablo')) return { delta: 30, reply: '“Listede tanımadığım: 12.” Tanımadığınız arkadaşlar yani.', evidence: 'n_tablo', claim };
          if (has(p, 'g3')) return { delta: 20, reply: 'Rahmi Bey emekli olmuş, keçi bakıyor. Keçilerle mi bağlanıyor?', evidence: 'g3', claim };
          return { delta: 8, reply: 'On iki telefon numarası istiyorum. Pazartesi hepsini arayacağım.', claim };
        },
      },
      {
        id: 'sayim',
        text: 'Sayarken karışmış. Bazı oyları iki kere saymışım.',
        judge: () => {
          const claim = 'sayim';
          return has(p, 'p_pusula')
            ? { delta: 28, reply: 'Karışan oyların fotoğrafını da çekmişsiniz. Gece yarısı, yan yana dizip.', evidence: 'p_pusula', claim }
            : { delta: 14, reply: 'Fazla oyların on ikisi de size çıkmış. Şanslı bir hata.', claim };
        },
      },
      {
        id: 'liste',
        text: 'Bana gelen listede 38 kişi vardı.',
        judge: () => {
          if (has(p, 'h1')) return { delta: -10, reply: 'Berrin Hanım göndermiş, evet, 38 kişi. Peki bu on iki kişi nerede oturuyor?', evidence: 'h1', good: true };
          if (has(p, 'n_liste')) return { delta: 4, reply: 'Şüphelenip not almışsınız ama kimseye söylememişsiniz. Neden?', evidence: 'n_liste' };
          if (has(p, 'g6')) return { delta: -4, reply: 'Berrin Hanım gruba “Liste bende” yazmış. Kime soracağım belli oldu.', evidence: 'g6', good: true };
          return { delta: 12, reply: 'Berrin Hanım “Ben izindeyim” deyip kapattı. Liste nerede?' };
        },
      },
      {
        id: 'sevilen',
        text: 'Sevilen biriyim. Ben de şaşırdım.',
        judge: () => {
          if (has(p, 'n_konusma')) return { delta: 22, reply: '“Şaşır.” Konuşma metninizin ilk maddesi bu.', evidence: 'n_konusma' };
          if (has(p, 'k2')) return { delta: 14, reply: 'Kupacı bile “Kazanamasanız da” demiş. Şaşıracağınızı ona söylememişsiniz.', evidence: 'k2' };
          if (has(p, 'm1')) return { delta: -3, reply: 'Anneniz de öyle yazmış. Onun oyunu saymıyoruz ama devam edin.', evidence: 'm1', good: true };
          return { delta: 8, reply: 'Girişte dört kişiye sizi sordum. İkisi “Hangisi?” dedi.' };
        },
      },
      confess,
    ],
  },
  {
    id: 'kalem',
    ask: (p) => {
      if (has(p, 'k1')) return { text: 'Kupanız 5 Aralık’ta hazırmış. Sonuç 9 Aralık’ta açıklanmış. On iki pusula da aynı mor kalemle yazılmış. Kim yazdı bunları?', evidence: 'k1', delta: 10 };
      if (has(p, 'p_kupa')) return { text: 'Kupanızla fotoğraf çekmişsiniz, sonuçtan dört gün önce. On iki pusula da aynı mor kalemle yazılmış. Kim yazdı bunları?', evidence: 'p_kupa', delta: 8 };
      if (has(p, 'bank')) return { text: 'Kupanın parasını sonuçtan dört gün önce ödemişsiniz. On iki pusula da aynı mor kalemle yazılmış. Kim yazdı bunları?', evidence: 'bank', delta: 8 };
      return { text: 'On iki pusula, aynı mor kalem, aynı el yazısı. Kulağınızın arkasında da mor bir kalem var. Kim yazdı bunları?' };
    },
    options: (p) => [
      {
        id: 'posta',
        text: 'Telefonda söylediler, ben yazdım. Vekâleten.',
        judge: () => {
          const claim = 'posta';
          if (has(p, 'fav_rahmi')) return { delta: 28, reply: 'Rahmi Bey’e ne diyeceğini az önce siz yazmışsınız.', evidence: 'fav_rahmi', claim };
          if (has(p, 'r3')) return { delta: 24, reply: 'Rahmi Bey kime oy verdiğini size soruyor. Vekâlet öyle verilmez.', evidence: 'r3', claim };
          if (has(p, 'n_tablo')) return { delta: 22, reply: 'Önce kaç oy gerektiğini hesaplamışsınız, sonra tam o kadar telefon mu gelmiş?', evidence: 'n_tablo', claim };
          if (p.favor === 'rahmi') return { delta: -14, reply: 'Rahmi Bey’i aradım. “Verdim, kazandık mı?” dedi. Arkadan keçi sesi geldi ama kabul.', good: true, claim };
          if (has(p, 'g2')) return { delta: -8, reply: 'Pazartesi gruba da böyle yazmışsınız. Tutuyor.', evidence: 'g2', good: true, claim };
          return { delta: 8, reply: 'On iki telefon, on iki vekâlet. Not aldım.', claim };
        },
      },
      {
        id: 'yazici',
        text: 'Can Yazıcı yazdı. Köşedeki bölmede oturur.',
        judge: () => {
          const claim = 'yazici';
          if (has(p, 'fav_berrin')) return { delta: 28, reply: 'İzinde dedirtmek için az önce Berrin Hanım’a yazmışsınız.', evidence: 'fav_berrin', claim };
          if (has(p, 'p_yazici')) return { delta: 24, reply: 'O masada yazıcı var Tarık Bey. İsimliği de önünde.', evidence: 'p_yazici', claim };
          if (has(p, 'e5')) return { delta: 20, reply: 'Stajyer o masaya gitmiş. Yazıcıdan başka kimse yokmuş.', evidence: 'e5', claim };
          if (p.favor === 'berrin') return { delta: -14, reply: 'Berrin Hanım’ı aradım. “Can izinde” dedi. Kendisi de izindeymiş. Yangın merdiveninden konuşuyordu.', good: true, claim };
          if (has(p, 'h3')) return { delta: -8, reply: 'Berrin Hanım da “Utangaçtır” demiş. Sessizlerden korkulur.', evidence: 'h3', good: true, claim };
          return { delta: 14, reply: 'Masada kimse yok. Bir yazıcı var, o da kâğıt istiyor.', claim };
        },
      },
      {
        id: 'ortak',
        text: 'Kimin yazdığı önemli değil. Ödül bütün katın.',
        judge: () => {
          const claim = 'ortak';
          if (has(p, 'p_otopark')) return { delta: 22, reply: 'Bütün katın, öyle mi? Fotoğrafın altına ne yazmışsınız?', evidence: 'p_otopark', claim };
          if (has(p, 'fav_grup')) return { delta: 18, reply: 'Bu cömertlik size ben asansördeyken gelmiş.', evidence: 'fav_grup', claim };
          if (p.favor === 'grup') return { delta: -16, reply: 'Toplantı odasında otopark için kura çekiyorlar. Bana da kâğıt uzattılar. Şimdi anladım.', good: true, claim };
          if (has(p, 'p_pasta')) return { delta: -8, reply: 'Pastada da sizin adınız yok, “8. KAT” yazıyor. Tuhaf ama tutuyor.', evidence: 'p_pasta', good: true, claim };
          return { delta: 12, reply: 'Katın bundan haberi var mı?', claim };
        },
      },
    ],
  },
  {
    id: 'araba',
    when: (p) => has(p, 'f2') || has(p, 'f4') || has(p, 'bank'),
    ask: (p) => {
      if (has(p, 'f2')) return { text: 'Galeriye 4 Aralık’ta “Ayın onunda elime 50.000 geçecek” yazmışsınız. Sonuç dokuzunda açıklandı. Nereden biliyordunuz?', evidence: 'f2', delta: 8 };
      if (has(p, 'bank')) return { text: 'Ödül ayın onunda yatmış, on ikisinde oto galeriye gitmiş. Yerinizde bir sandalye duruyor. Araba nerede?', evidence: 'bank_araba' };
      return { text: 'Bir oto galeriyle yazışmışsınız. Yerinizde bir sandalye duruyor. Araba nerede?', evidence: 'f4' };
    },
    options: (p) => [
      {
        id: 'ehliyet',
        text: 'Ehliyetim yok. Araba galeride bekliyor.',
        judge: () =>
          has(p, 'f4')
            ? { delta: -6, reply: 'Önce otopark, sonra araba, en son ehliyet. Siz her işe sondan başlıyorsunuz.', evidence: 'f4', good: true }
            : { delta: 5, reply: 'Ehliyetsiz birine araba satmışlar. Onu da ayrı yazıyorum.' },
      },
      {
        id: 'guven',
        text: 'Kazanacağıma inanıyordum.',
        judge: () => {
          if (has(p, 'n_tablo')) return { delta: 12, reply: '“Ben: 2.” İnancın hesabını da yapmışsınız.', evidence: 'n_tablo' };
          if (has(p, 'f2')) return { delta: 5, reply: 'Kuruşu kuruşuna inanmışsınız. Günüyle beraber.', evidence: 'f2' };
          return { delta: 0, reply: 'Kalan 5.000 lira da ona mı yetti? İnanç pahalı şey.' };
        },
      },
      {
        id: 'anneme',
        text: 'Araba anneme sürpriz.',
        judge: () => {
          if (has(p, 'm3')) return { delta: 8, reply: 'Kadın “Araban yok” demiş, siz “Oturuyorum” demişsiniz. Sürpriz iyi saklanmış.', evidence: 'm3' };
          if (has(p, 'm1')) return { delta: -5, reply: 'Bütün apartmana ödülü anlatmış. Araba da gelirse apartman taşınır.', evidence: 'm1', good: true };
          return { delta: 6, reply: 'Annenizi aradım. Ehliyeti yokmuş. Ailece yokmuş.' };
        },
      },
    ],
  },
  {
    id: 'gece',
    ask: () => ({ text: 'Kapı kaydına göre 8 Aralık’ta saat 23.40’ta ofistesiniz. Karton firmasında gece yarısı ne acil olabilir?' }),
    options: (p, t) => [
      {
        id: 'mesai',
        text: 'Fazla mesai yapıyordum.',
        judge: () => {
          if (has(p, 'v_efe')) return { delta: 20, reply: 'Yazıcı da sizinle mesaiye kalmış. On iki boş pusula basmış.', evidence: 'v_efe' };
          if (has(p, 'bank')) return { delta: 10, reply: 'Bir gün önce on iki mor kalem almışsınız. Mesainin malzemesi de sizden.', evidence: 'bank_kalem' };
          return { delta: -3, reply: 'Parasını da vermezler. Bizde de öyle.', good: true };
        },
      },
      {
        id: 'lazanya',
        text: 'Şükran’ın lazanyasını yedim.',
        judge: () => {
          if (has(p, 'p_lazanya')) return { delta: -14, reply: 'Toplantı odasından bir ses geldi: “BİLİYORDUM!” Gece konusunu kapatıyorum. Siz Şükran Hanım’la görüşürsünüz.', evidence: 'p_lazanya', good: true };
          if (has(p, 'g4')) return { delta: -6, reply: 'Şükran Hanım da o geceyi yazmış. Ayıp ama saat tutuyor.', evidence: 'g4', good: true };
          return { delta: 14, reply: 'Kimse durup dururken lazanya itiraf etmez. Kap nerede?' };
        },
      },
      {
        id: 'cicek',
        text: 'Kattaki çiçekleri suladım.',
        judge: () => ({ delta: 10, reply: 'Hepsi plastik.' }),
      },
      {
        id: 'yardim',
        text: 'Can Yazıcı’ya yardım ettim.',
        judge: () =>
          claimed(t, 'yazici')
            ? { delta: 4, reply: 'Kapı yalnız sizi kaydetmiş. Demek hiç eve gitmiyor.' }
            : { delta: 12, reply: 'Can Yazıcı mı? Yeni bir isim. Yazayım.' },
      },
    ],
  },
  {
    id: 'efe',
    ask: (p) => {
      if (has(p, 'e2')) return { text: 'Stajyere yazdığınız şu cümleyi bana sesli okur musunuz?', evidence: 'e2', delta: 48 };
      if (has(p, 'e1')) return { text: 'Stajyer kutuya on iki pusula atmış, güvenliğe de kargo demiş. Nedir bu?', evidence: 'e1', delta: 18 };
      if (has(p, 'fav_efe')) return { text: 'Stajyere az önce ne göstereceğini yazmışsınız. Bana tur mu hazırlıyorsunuz?', evidence: 'fav_efe', delta: 12 };
      if (has(p, 'e3')) return { text: 'Stajyer defterine “Arşiv” yazmış. Konuşmanın başı da yok. Ne arşivledi bu çocuk?', delta: 3 };
      return { text: 'Stajyerle konuşmanızda koca bir boşluk var. Çocuk bu işin neresinde?', delta: 6 };
    },
    options: (p, t) => [
      {
        id: 'egitim',
        text: 'Staj eğitimiydi. Sandık düzenini öğrendi.',
        judge: () => (has(p, 'e1') || has(p, 'e2') ? { delta: 8, reply: 'Öğrenmiş, evet.' } : { delta: 0, reply: 'Bizim stajyer altı aydır kahve öğreniyor.' }),
      },
      {
        id: 'sat',
        text: 'Suçlu Can Yazıcı. Ben onu koruyordum.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'p_yazici')) return { delta: 20, reply: 'Yazıcıyı neden koruyordunuz? Tozdan mı?', evidence: 'p_yazici', flag };
          if (has(p, 'bank_yazici')) return { delta: 16, reply: 'O da size 6.000 lira göndermiş. Koruma ücreti mi?', evidence: 'bank_yazici', flag };
          if (claimed(t, 'posta')) return { delta: 16, reply: 'Az önce oylar telefonla gelmişti. Karar verin.', flag };
          if (has(p, 'h3')) return { delta: -12, reply: '“Karıştırma” yazmış Berrin Hanım. Demek onu koruyan tek siz değilsiniz.', evidence: 'h3', good: true, flag };
          return { delta: -6, reply: 'Soyadı Yazıcı. Mesleğini sormuyorum.', flag };
        },
      },
      {
        id: 'otopark',
        text: 'Otoparkta oturuyorum, onu konuşuyorduk.',
        judge: () => {
          if (has(p, 'e4')) return { delta: -4, reply: 'Montunuzu hatırlatmış. İyi çocuk.', evidence: 'e4', good: true };
          if (has(p, 'bank')) return { delta: -2, reply: 'Sandalyeyi almışsınız, şemsiyesi de var. Buna inanırım.', evidence: 'bank_sandalye', good: true };
          return { delta: 6, reply: 'Otoparkla ilgili bir şey göremiyorum. Onu da mı sildiniz?' };
        },
      },
    ],
  },
  {
    id: 'kart',
    when: (p) => has(p, 'n_kart') || has(p, 'm6') || has(p, 'v_anne'),
    ask: (p) => {
      if (has(p, 'm6')) return { text: 'Annenize on dört oy aldığınızı yazmışsınız. “On ikisine ben söylerim” demişsiniz. Söylediniz mi?', evidence: 'm6', delta: 8 };
      if (has(p, 'n_kart')) return { text: 'Notlarınızda bir teşekkür kartı var, “Sevgili Can” diye başlıyor. Oy verenlere teşekkür ettiniz mi?', evidence: 'n_kart', delta: 3 };
      return { text: 'Anneniz oy verenlere tek tek teşekkür etmenizi istemiş. Ettiniz mi?', evidence: 'v_anne' };
    },
    options: (p, t) => [
      {
        id: 'ettim',
        text: 'Ettim. Hepsinin evine gittim.',
        judge: () => {
          if (has(p, 'bank')) return { delta: 12, reply: 'On dört oy almışsınız, on iki kart. Gerçek olan iki kişiye kart yok mu?', evidence: 'bank_kart' };
          if (claimed(t, 'uzaktan')) return { delta: 9, reply: 'Rahmi Bey köyde. Oraya otoparktaki sandalyeyle mi gittiniz?' };
          return { delta: 6, reply: 'On iki adres yazın. Ben de gidip teşekkür edeyim.' };
        },
      },
      {
        id: 'utandim',
        text: 'Utandım, daha etmedim.',
        judge: () =>
          has(p, 'v_anne')
            ? { delta: -6, reply: '“Ayıp olmasın” demiş. Olmuş. Ama annesinden çekinen adamı anlarım.', evidence: 'v_anne', good: true }
            : { delta: 3, reply: 'Utanan adam iki litrelik kupa yaptırmaz.' },
      },
      {
        id: 'masa',
        text: 'Can Yazıcı’nın kartını masasına bıraktım.',
        judge: () => {
          if (!claimed(t, 'yazici')) return { delta: 9, reply: 'O masaya baktım. Kart yok, Can da yok.' };
          if (has(p, 'n_kart')) return { delta: -9, reply: '“Sensiz çıktı alamazdık.” Aranız iyiymiş. Kimse görmediği birine böyle yazmaz.', evidence: 'n_kart', good: true };
          return { delta: -3, reply: 'Hikâyeniz yerinde duruyor. Can da öyle.', good: true };
        },
      },
    ],
  },
  {
    id: 'bank_yazici',
    when: (p) => has(p, 'bank_yazici') || has(p, 'h4') || has(p, 'n_liste'),
    ask: (p) => {
      if (has(p, 'bank_yazici')) return { text: 'Çarşamba 3.000, perşembe 3.000 lira gelmiş. Gönderen Can Yazıcı. Kim bu cömert insan?', evidence: 'bank_yazici', delta: 4 };
      if (has(p, 'h4')) return { text: 'Berrin Hanım otopark yerinizi sevip sevmediğinizi sormuş. Bu bir soru mu, tehdit mi?', evidence: 'h4', delta: 4 };
      return { text: 'Notlarınızda “Bu insanlar kim?” yazıyor. Ben de aynı şeyi soracaktım. Kim bunlar?', evidence: 'n_liste', delta: 4 };
    },
    options: (p) => [
      {
        id: 'saka',
        text: 'Ofis içi bir şaka.',
        judge: () =>
          has(p, 'bank_yazici')
            ? { delta: 14, reply: '6.000 liralık şaka. Ben de bu ofiste çalışmak istiyorum.', evidence: 'bank_yazici' }
            : { delta: 8, reply: 'Yirmi dört kişi camdan bakıyor. Gülen yok.' },
      },
      {
        id: 'sus',
        text: 'Liste konusunda susmamı istiyorlar.',
        judge: () =>
          has(p, 'h4')
            ? { delta: -8, reply: 'Yazılı da istemişler. Bu artık yalnız sizin meseleniz değil.', evidence: 'h4', good: true, flag: 'hush' }
            : { delta: 10, reply: 'Kim istiyor? Mesajı gösterin. Onu da mı sildiniz?' },
      },
      {
        id: 'bakmadim',
        text: 'Bilmiyorum, hiç bakmadım.',
        judge: () =>
          has(p, 'r2')
            ? { delta: 12, reply: 'Rahmi Bey maaşı kime yatıyor diye sormuş, “Sorarım” demişsiniz. Demek bakmışsınız.', evidence: 'r2' }
            : { delta: 8, reply: 'Kendi telefonunuza. Bir de yılın çalışanısınız.' },
      },
    ],
  },
  {
    id: 'kim',
    when: (_, t) => flagged(t, 'hush'),
    ask: () => ({ text: 'Listede bir Can Yazıcı var. Kapı kaydında hiç yok. Kim bu insan?' }),
    options: (p) => [
      {
        id: 'kim_utangac',
        text: 'Utangaç bir arkadaş.',
        judge: () =>
          has(p, 'h2')
            ? { delta: 13, reply: '“Can Yazıcı kim? Hiç görmedim.” Bunu siz yazmışsınız.', evidence: 'h2' }
            : { delta: 10, reply: 'Dört yıldır kapıdan geçmemiş. O kadar da utanılmaz.' },
      },
      {
        id: 'kim_hayalet',
        text: 'Öyle biri yok. Berrin Hanım ofise bakıp uydurdu.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 'p_yazici')) return { delta: -14, reply: 'Yazıcıya isimlik takmış. Girişteki saksıda da “Fikret” yazıyordu. Selam vermiştim.', evidence: 'p_yazici', good: true, flag };
          if (has(p, 'n_liste')) return { delta: -12, reply: 'Yazıcı, saksı, sebil. Kadın etrafına bakıp işe almış.', evidence: 'n_liste', good: true, flag };
          if (has(p, 'e5')) return { delta: -12, reply: 'Stajyer yılbaşı hediyesini verecek kimse bulamamış. Toner alsın.', evidence: 'e5', good: true, flag };
          return { delta: 10, reply: 'İnsan kaynaklarını insan uydurmakla suçluyorsunuz. Elinizde ne var?' };
        },
      },
      {
        id: 'kim_necati',
        text: 'Necati Bey’in takma adı.',
        judge: () => ({ delta: 8, reply: 'Camın arkasından bir ses geldi: “Ben elli sekiz yıldır Necati’yim!”' }),
      },
    ],
  },
  {
    id: 'kayit',
    when: (p) => has(p, 'e6') || has(p, 'g8') || has(p, 'g9'),
    ask: (p) => {
      if (has(p, 'e6')) return { text: 'Güvenlik defterinde 9 Aralık sabahı bir kargo var. Teslim alan Suna Sebil. Stajyer “İmzasını da attım” diyor. Suna Hanım nerede?', evidence: 'e6', delta: 5 };
      if (has(p, 'g9')) return { text: 'Girişteki saksıya İK doğum günü kartı bırakmış. “İyi ki doğdun Fikret.” Listenizde de bir Fikret Saksı var. Bana söyleyeceğiniz bir şey var mı?', evidence: 'g9' };
      return { text: 'Necati Bey bana dört klasör kapı kaydı verdi. Can Yazıcı dört yıldır ne girmiş ne çıkmış. Bu insan işe nasıl geliyor?', evidence: 'g8' };
    },
    options: (p, t) => [
      {
        id: 'ik',
        text: 'Onu İK bilir. Berrin Hanım’a sorun.',
        judge: () =>
          has(p, 'h5')
            ? { delta: -5, reply: '“Polis geliyormuş. Ben yıllık izindeyim.” İzin formunu 18.34’te doldurmuş. Soracağım.', evidence: 'h5', good: true }
            : { delta: 4, reply: 'Aradım. Telefonu yangın merdiveninde çaldı, sonra kapandı.' },
      },
      {
        id: 'stajyer',
        text: 'Stajyer karıştırmıştır.',
        judge: () =>
          has(p, 'e4')
            ? { delta: 10, reply: 'O çocuk size montunuzu hatırlatmış. Siz onu bana veriyorsunuz.', evidence: 'e4' }
            : { delta: 6, reply: 'Çocuk sonbaharda gelmiş. Bu liste ondan eski.' },
      },
      {
        id: 'sessiz',
        text: 'Çok sessiz çalışırlar. Kimseyi rahatsız etmezler.',
        judge: () => {
          const flag = 'cover';
          if (flagged(t, 'exposed')) return { delta: 16, reply: 'Az önce uydurma dediniz. Şimdi sessiz oldular.' };
          if (has(p, 'n_liste')) return { delta: 12, reply: '“Fikret Saksı: girişteki saksı.” Sessizliğin sebebini biliyormuşsunuz.', evidence: 'n_liste', flag };
          if (p.favor === 'berrin') return { delta: -6, reply: 'Berrin Hanım da aynı cümleyi kurdu. Kelimesi kelimesine. Peki.', good: true, flag };
          return { delta: 2, reply: 'Sekiz katta bir tek onlar bana dert anlatmadı. Doğru.', flag };
        },
      },
    ],
  },
  {
    id: 'teklif',
    when: (p) => has(p, 'h6') || has(p, 'h7') || has(p, 'n_hayalet'),
    ask: (p) => {
      if (has(p, 'h7')) return { text: 'Berrin Hanım’a “Ne kadar utangaç olmam lazım?” diye sormuşsunuz. Neye başvurdunuz?', evidence: 'h7', delta: 5 };
      if (has(p, 'h6')) return { text: 'Berrin Hanım size görevi olmayan bir iş teklif etmiş. Ne cevap verdiniz?', evidence: 'h6' };
      return { text: 'Berrin Hanım’ın bir teklifini tartmışsınız. Eksilerde “Ben yokum” yazıyor. Neydi bu teklif?', evidence: 'n_hayalet', delta: 3 };
    },
    options: (p, t) => [
      {
        id: 'ret',
        text: 'İstemedim. Ben görünmeyi severim.',
        judge: () => {
          if (has(p, 'n_hayalet')) return { delta: 9, reply: 'Artılarını yazmışsınız. Toplantı olmaması sizi epey düşündürmüş.', evidence: 'n_hayalet' };
          if (has(p, 'p_otopark')) return { delta: -6, reply: 'Otoparkın ortasına sandalye atıp oturmuşsunuz. Görünmüşsünüz.', evidence: 'p_otopark', good: true };
          return { delta: 2, reply: 'Kulağınızda mor kalem, elinizde kova gibi kupa. Olabilir.' };
        },
      },
      {
        id: 'rusvet',
        text: 'Rüşvetti. Listeyi unutmamı istedi.',
        judge: () => {
          if (has(p, 'h7')) return { delta: 11, reply: 'İnsan rüşvete “Ne kadar utangaç olmam lazım?” diye cevap vermez.', evidence: 'h7' };
          if (has(p, 'h6')) return { delta: -7, reply: '“Görevi yok, kapı kartı yok, maaşı var.” İlk defa bir rüşvetin iş ilanını okuyorum.', evidence: 'h6', good: true, flag: 'offer' };
          return { delta: 9, reply: 'Teklifin kendisi yok. Artılarını, eksilerini yazmışsınız.', evidence: 'n_hayalet' };
        },
      },
      {
        id: 'utangac',
        text: 'Utangacımdır. İş bana göre.',
        judge: () => {
          if (flagged(t, 'exposed')) return { delta: 14, reply: 'O kadronun uydurma olduğunu az önce siz anlattınız.' };
          if (flagged(t, 'cover')) return { delta: -8, reply: 'Can Yazıcı’nın yanında boş masa var. İkiniz de konuşmazsınız.', good: true, flag: 'shy' };
          return { delta: 7, reply: 'Geldiğimden beri kendinizi anlatıyorsunuz. Bu iş zor.' };
        },
      },
    ],
  },
  {
    id: 'son',
    ask: () => ({ text: 'Son kez soruyorum. Toplantı odasında yirmi dört kişi pastaya bakıyor, kimse kesemiyor. Bu işi kim çevirdi?' }),
    options: (p, t) => [
      {
        id: 'arkasinda',
        text: 'Anlattığım gibi. Sözümün arkasındayım.',
        judge: () => {
          const stories = new Set(t.claims.filter((c) => c !== 'uzaktan' && c !== 'sayim')).size;
          // Remote colleagues voting by phone is one story, not two.
          const mixed = claimed(t, 'sayim') || (claimed(t, 'uzaktan') && !claimed(t, 'posta')) || (flagged(t, 'framed') && !claimed(t, 'yazici'));
          if (stories === 1 && !mixed) return { delta: -6, reply: 'Baştan beri aynı şeyi söylediniz.', good: true };
          return { delta: 12, reply: 'Hangisinin arkasındasınız? Hikâyeleriniz de oylar gibi, fazla çıkıyor.' };
        },
      },
      {
        id: 'necati',
        text: 'Necati Bey ikinci oldu, hazmedemiyor.',
        judge: () => {
          if (has(p, 'n_mektup')) return { delta: 16, reply: 'Ona yazdığınız mektup öyle demiyor.', evidence: 'n_mektup' };
          if (has(p, 'g7')) return { delta: -9, reply: '“On dokuz yıldır ikinciyim.” Bu cümle insana polis de aratır, haklısınız.', evidence: 'g7', good: true };
          if (has(p, 'v_necati')) return { delta: -5, reply: 'Pusulaları büyütüp evinin duvarına asmış. Aralarına ip çekmiş mi, ona bakacağım.', evidence: 'v_necati', good: true };
          return { delta: 12, reply: 'Adam size pasta ayırmış. Ayıp ediyorsunuz.' };
        },
      },
      {
        id: 'ilk',
        text: 'Benimki on iki oy. Berrin Hanım’ınki on iki maaş.',
        judge: () => {
          const n = proofs(p, t);
          const evidence = has(p, 'v_berrin') ? 'v_berrin' : has(p, 'r1') ? 'r1' : undefined;
          if (n >= 3) return { delta: -30, reply: 'Bordroda 38 kişi, ofiste 26 sandalye. Ayda 480.000 lira. Berrin Hanım hangi izindeydi?', evidence, good: true, flag: 'turned' };
          if (n === 2) return { delta: -6, reply: 'İki şey aynı kapıyı gösteriyor ama yetmez. Yine de kapıyı aklımda tuttum.', evidence, good: true };
          return { delta: 16, reply: 'Güzel cümle. Arkası boş.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  yirttin: {
    title: 'Ödül sende kaldı',
    body: 'Komiser Selma sekiz katı yine dura dura indi. Necati Bey yirminci yıla ikinci başlıyor. Otopark bir yıl senin. Arabanın taksidi dört yıl.',
  },
  ortak: {
    title: 'Ödül bütün katın oldu',
    body: 'Otoparka nöbet listesi asıldı. Sana 29 Şubat düştü. Şükran sandalyeni lazanya karşılığı kiralıyor.',
  },
  yazici: {
    title: 'Can Yazıcı gözaltında',
    body: 'Yazıcıyı iki memur indirdi. Sorguda tek sayfa ifade verdi: “Kâğıt sıkıştı.” Artık çıktı almak için yedinci kata iniyorsun. Orada seni tanımıyorlar.',
  },
  hayalet: {
    title: 'Hayalet kadroya geçtin',
    body: 'Berrin Hanım seni ocakta yeniden işe aldı. Maaşın yatıyor, kartın kapıyı açmıyor. Masanda bir vantilatör var, isimliğinde “Tarık Bal” yazıyor. Aralıkta vantilatör yılın çalışanı seçildi. Necati Bey ikinci oldu.',
  },
  berrin: {
    title: 'Hayaletler işten çıkarıldı',
    body: 'Berrin Hanım yangın merdiveninde, kucağında saksıyla yakalandı. On iki çalışan aynı gün kovuldu, hiçbiri itiraz etmedi. Komiser Selma çıkarken durdu, kulağının arkasındaki mor kalemi aldı ve cebine koydu.',
  },
  ikisi: {
    title: 'On iki oy, on iki maaş',
    body: 'Sen oyları anlattın, Berrin Hanım maaşları. Şimdi bodrumda ikiniz kırk yıllık arşivi elle temize çekiyorsunuz. Yazıcı istediniz. “O artık burada çalışmıyor” dediler.',
  },
  itiraf: {
    title: 'Doğruyu söyledin',
    body: 'Ödül Necati Bey’e geçti. Konuşması on dokuz yıldır hazırdı, kırk dakika sürdü. Kupada senin adın yazıyor ama her sabah kahvesini ondan içiyor.',
  },
  karakol: {
    title: 'Karakola gidiyorsun',
    bad: true,
    body: 'Asansör her katta durdu. Her katta biri binip kelepçene baktı. Aşağıda sandalyeni gördün, kaldırıma konmuştu. Yerine Komiser Selma park etmiş.',
  },
};

export const ofis: CaseFile = {
  id: 'ofis',
  title: 'Yılın Çalışanı',
  teaser: 'Ödülü sen kazandın. Oyları da sen saydın. Müfettiş asansörde.',
  price: '2,99 $',
  intro: [
    'Karton firmasında çalışan Tarık’sın. Yılın çalışanı seçilmek için on iki sahte oy yazdın. 50.000 lira ve özel otopark yeri kazandın. Araban yok. Adını kullandığın on iki kişiyi de ofiste gören yok. Biri polisi aradı.',
    'Ofis sekizinci katta, asansör her katta duruyor. O sırada telefonundaki delilleri ayıkla. Hepsini silersen de anlarlar.',
  ],
  owner: 'Tarık’ın telefonu',
  clock: '18.40',
  arrival: {
    steps: 8,
    at: 'Asansör {n}. katta',
    waiting: 'Komiser asansör bekliyor',
    delay: 'Kurye asansörü koliyle tutuyor',
    late: 'Süren doldu. Telefon elinde, kupa masada, kalem kulağının arkasında.',
  },
  threads,
  photos,
  notes,
  voices,
  balance: '7.812 TL',
  bank,
  favors,
  live,
  evidence,
  questions: withLive(questions, live),
  endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'ikisi' : 'itiraf';
    if (t.suspicion >= ARREST_AT) return 'karakol';
    if (flagged(t, 'turned')) return 'berrin';
    // A written confession she has read cannot be talked away; only a bigger thief distracts her.
    if (t.caughtBy.includes('e2')) return 'karakol';
    if (flagged(t, 'shy')) return 'hayalet';
    if (flagged(t, 'framed') || claimed(t, 'yazici')) return 'yazici';
    if (claimed(t, 'ortak')) return 'ortak';
    return 'yirttin';
  },
};
