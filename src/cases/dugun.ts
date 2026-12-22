import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'grup',
    name: 'Düğün Komitesi',
    sub: '9 kişi',
    group: true,
    color: '#A8506B',
    messages: [
      { id: 'g1', from: 'Perihan Hanım', text: 'Herkese tembihledim. Çeyrekten aşağısı yok. Tost makinesi getiren kapıdan döner.', time: 'Pzt 10.05' },
      { id: 'g2', from: 'Perihan Hanım', text: 'Saydım. Yirmi misafir, yirmi çeyrek. 200.000 lira eder. Deftere yazdım.', time: '20.52' },
      { id: 'g3', from: 'Kameraman Tuncay', text: 'Düğün kayıtta. Ferdi Abi torbayı kabinine götürdü, orası karanlık, çekemedim.', time: '21.02' },
      { id: 'g7', from: 'Kameraman Tuncay', text: 'Arka kapıdan kuğu gibi bir şey soktular. Buz heykeli mi o?', time: '21.36' },
      { id: 'g8', from: 'ben', text: 'Evet. Buz heykeli. Dokunmayın, erir.', time: '21.37' },
      { id: 'g4', from: 'ben', text: 'Torba güvende. Volkan’da duruyor, siz oynayın.', time: '21.40' },
      { id: 'g5', from: 'Perihan Hanım', text: 'Volkan’ın üstünü aradım. Torba yok, üç dilim pasta var. Polisi aradım.', time: '22.01' },
      { id: 'g6', from: 'Sunucu Ferdi', text: 'Polis gelince haber verin, alkışla alalım.', time: '22.03' },
    ],
  },
  {
    id: 'volkan',
    name: 'Sağdıç Volkan',
    sub: 'pastanın yanında',
    color: '#C46A3B',
    messages: [
      { id: 'v1', from: 'Sağdıç Volkan', text: 'Kuğu gelin odasının kapısından sığar mı? Gelinlik zor sığdı.', time: '21.20' },
      { id: 'v2', from: 'ben', text: 'Kimseye söyleme. Takıları bozdurdum, kuğuyu aldım.', time: '21.22' },
      { id: 'v3', from: 'Sağdıç Volkan', text: 'Ağzım mühürlü. Kremayla.', time: '21.23' },
      { id: 'v4', from: 'Sağdıç Volkan', text: 'Gruba torba Volkan’da yazmışsın. Bende torba yok, pasta var.', time: '21.45' },
      { id: 'v5', from: 'Sağdıç Volkan', text: 'Yarın gölde ilk sıra benim, unutma.', time: '21.50' },
      { id: 'v6', from: 'Sağdıç Volkan', text: 'Kaynanan üstümü arıyor. Pastayı bulursa seni satarım.', time: '21.58' },
    ],
  },
  {
    id: 'nedim',
    name: 'Kuyumcu Nedim',
    sub: '9 numaralı masada',
    color: '#8A6A2A',
    messages: [
      { id: 'd1', from: 'Kuyumcu Nedim', text: 'Damat, getirdiğin yirmi altına baktım. On ikisi çikolata.', time: '21.12' },
      { id: 'd2', from: 'ben', text: 'Nasıl çikolata?', time: '21.13' },
      { id: 'd3', from: 'Kuyumcu Nedim', text: 'Sütlü. Birini yedim, kusura bakma.', time: '21.13' },
      { id: 'd4', from: 'Kuyumcu Nedim', text: 'Gerçek olan sekizini bozdum, 80.000 hesabında. Kuğuyu güle güle kullan.', time: '21.18' },
      { id: 'd5', from: 'Kuyumcu Nedim', text: 'Geçen ay Serap’ın düğününde de dokuz çikolata çıkmıştı. Sunucu aynıydı.', time: '21.19' },
    ],
  },
  {
    id: 'derya',
    name: 'Derya',
    sub: 'pistte, halayda',
    color: '#5B6C8F',
    messages: [
      { id: 'e1', from: 'Derya', text: 'Balayı için büyük sürpriz dedin. Ne kadar büyük?', time: 'Per 23.10' },
      { id: 'e2', from: 'ben', text: 'İki kişilik. Pedallı. Fazlasını söylemem.', time: 'Per 23.11' },
      { id: 'e6', from: 'Derya', text: 'Pedallı mı? Dokuz yaşımda kuğu sırasının en önüne gelmiştim. Park kapandı.', time: 'Per 23.12' },
      { id: 'e7', from: 'ben', text: 'Hiçbir şey demiyorum.', time: 'Per 23.13' },
      { id: 'e3', from: 'Derya', text: 'Gelin odasına neden giremiyorum? Gelin benim.', time: '21.55' },
      { id: 'e4', from: 'ben', text: 'Ayakkabım sıktı canım, dinleniyorum.', time: '21.56' },
      { id: 'e5', from: 'Derya', text: 'Polis geldi, halaya girdi. Komiser hanım çok iyi oynuyor.', time: '22.04' },
    ],
  },
  {
    id: 'ferdi',
    name: 'Sunucu Ferdi',
    sub: 'mikrofonu açık',
    color: '#7C2F3B',
    messages: [
      { id: 'f1', from: 'Sunucu Ferdi', text: 'Damat Bey, torba kabinimde dursun, siz oynayın. Bütün düğünlerimde öyle yaparım.', time: 'Sal 14.10' },
      { id: 'f2', from: 'ben', text: 'Çok incesiniz Ferdi Bey.', time: 'Sal 14.12' },
      { id: 'f3', from: 'Sunucu Ferdi', text: 'Torba kabinimde, emin ellerde. On dakikaya getiririm.', time: '20.58' },
      { id: 'f4', from: 'Sunucu Ferdi', text: 'Torbayı masanıza bıraktım. Bu gece açmayın, uğursuzluk getirir.', time: '21.08' },
      { id: 'f5', from: 'Sunucu Ferdi', text: 'Torbada eksik varsa benden bilmeyin. Ben çikolatadan hiç anlamam.', time: '22.02' },
      { id: 'f6', from: 'Sunucu Ferdi', text: 'Ben kuğu görmedim, siz kabin görmediniz. Anlaştık mı?', time: '22.03' },
      { id: 'f7', from: 'ben', text: 'Anlaştık.', time: '22.03' },
    ],
  },
  {
    id: 'kugu',
    name: 'KUĞU DÜNYASI',
    sub: 'işletme',
    color: '#3F55E0',
    messages: [
      { id: 'k1', from: 'KUĞU DÜNYASI', text: 'Sayın ONUR AYDIN, 80.000 TL tutarındaki Beyaz Kuğu pedallı tekneniz gelin odasına teslim edildi. İyi yüzmeler.', time: '21.35' },
      { id: 'k2', from: 'KUĞU DÜNYASI', text: 'Lütfen kuğuyu boynundan çekmeyiniz. Herkes boynundan çekiyor.', time: '21.36' },
      { id: 'k3', from: 'KUĞU DÜNYASI', text: 'Teslimatımızı puanlayın. Teslim alan: VOLKAN. Not: Ağzı doluydu.', time: '21.37' },
    ],
  },
  {
    id: 'otel',
    name: 'Göl Otel',
    sub: 'resepsiyon',
    color: '#4F6F8F',
    messages: [
      { id: 'o1', from: 'Göl Otel', text: 'Sayın ONUR AYDIN, balayı odanız hazır. 2 yetişkin, 1 kuğu.', time: 'Cum 11.20' },
      { id: 'o2', from: 'ben', text: 'Kuğuyu havuza koyabilir miyiz?', time: 'Cum 11.24' },
      { id: 'o3', from: 'Göl Otel', text: 'Havuza hayvan alamıyoruz.', time: 'Cum 11.31' },
      { id: 'o4', from: 'ben', text: 'Hayvan değil, tekne.', time: 'Cum 11.32' },
      { id: 'o5', from: 'Göl Otel', text: 'Tekne de alamıyoruz. İlk kez soruldu.', time: 'Cum 11.50' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_kugu', title: 'İlk binişim', detail: 'Bu akşam 21.38. Altına “Benim kuğum, sıra yok” yazmışsın.' },
  { id: 'p_teslimat', title: 'Arka kapı', detail: 'Bu akşam 21.34. Kuğunun etiketinde “Teslim: Gelin ve Damat” yazıyor.' },
  { id: 'p_cikolata', title: 'Torbanın içi', detail: 'Bu akşam 21.15. Bir altının yaldızını soymuşsun. Altından çikolata çıkmış.' },
  { id: 'p_liste', title: 'Perihan Hanım’ın defteri', detail: 'Bu akşam 20.56. “20 misafir, 20 çeyrek.” Altında: “20.55, torbayı Ferdi aldı.”' },
  { id: 'p_pasta', title: 'Pasta', detail: 'Bu akşam 20.10. Dört katlı. Volkan’ın geçtiği taraftan üç katlı.' },
  { id: 'p_fis', title: 'Fatura', detail: 'Beyaz Kuğu, iki kişilik, 80.000 TL. Ad: Onur Aydın.' },
];

const notes: Note[] = [
  { id: 'n_bahane', title: 'Torbayı sorarlarsa', body: '1. Volkan’da (kullanıldı)\n2. Halayda düştü\n3. Çiçekçi götürdü\n4. Hangi torba?\n5. Bayıl' },
  { id: 'n_plan', title: 'Parayı geri koyma planı', body: 'Kuğuyla bir tur 100 TL.\nHafta sonu 4 tur, 200 hafta.\nGöl kışın donuyor.\n8 yıl diyelim.' },
  { id: 'n_hesap', title: 'Tutmayan sayı', body: 'Takılan: 20\nGerçek: 8\nÇikolata: 12\nÇikolataları ben koymadım. Kime sorsam kuğuyu da anlatmam gerekir.' },
  { id: 'n_konusma', title: 'Damat konuşması', body: 'Sevgili Derya,\nseninle hayat sakin bir göl gibi.\n(Göl deme. Kuğuyu sorarlar.)' },
  { id: 'n_yemin', title: 'Evlilik yemini', body: 'Seninki benim, benimki senin.\nİyi günde, kötü günde.\n(Takı torbası buna dâhil mi? Birine sor.)' },
];

const voices: Voice[] = [
  { id: 's_volkan', from: 'Sağdıç Volkan', length: '0.12', text: '“Kuğuya bindim, boynu gıcırdadı! Üstüne duvak örttüm, merak etme. Uzaktan bakan iri bir teyze sanıyor.”' },
  { id: 's_tuncay', from: 'Kameraman Tuncay', length: '0.11', text: '“Ferdi Abi’nin kabininde iki koli çikolata altın gördüm. Çocuklar için dedi. Onur kardeş, düğün çocuksuz değil miydi?”' },
  { id: 's_anne', from: 'Annem', length: '0.09', text: '“Oğlum, torbaya sahip çık. Baban bizimkini takside unuttu, otuz yıldır anlatıyorum.”' },
  { id: 's_derya', from: 'Derya', length: '0.10', text: '“Onur, kapıyı aç. Kızgın değilim. Kızacak bir şey varsa şimdi söyle, pastadan sonra kızayım.”' },
];

const bank: BankRow[] = [
  { id: 'b1', date: '16 Eyl', title: 'Göl İskelesi', note: 'Tekne yeri, 1 yıl', amount: '−1.500' },
  { id: 'b2', date: '17 Eyl', title: 'F. ŞENSES', note: 'Açıklama: sunucu kaporası', amount: '−5.000' },
  { id: 'b7', date: '18 Eyl', title: 'GÖL OTEL', note: 'Balayı odası, 2 gece', amount: '−6.000' },
  { id: 'b3', date: '18 Eyl', title: 'Berber Kâzım', note: 'Damat tıraşı', amount: '−600' },
  { id: 'b8', date: '19 Eyl', title: 'F. ŞENSES', note: 'Açıklama: torba güvenliği', amount: '−1.000' },
  { id: 'b4', date: '19 Eyl', title: 'KUYUMCU NEDİM', note: 'Açıklama: 8 çeyrek', amount: '+80.000' },
  { id: 'b5', date: '19 Eyl', title: 'KUĞU DÜNYASI', note: 'Kart ile ödeme', amount: '−80.000' },
  { id: 'b6', date: '19 Eyl', title: 'KUĞU DÜNYASI', note: 'Can yeleği, 1 adet', amount: '−900' },
];

const live: Live[] = [
  {
    id: 'new_derya', thread: 'derya', from: 'Derya',
    text: 'Komiser hanım seni sordu, dinleniyor dedim. İçeriden bir şey gıcırdadı.',
    answers: [
      { id: 'new_derya_a', text: 'Öteki ayakkabım.', reads: [
        { question: 'oda', option: 'ayakkabi', delta: -6, reply: 'Gıcırtıyı da eşinize açıklamışsınız. Öteki ayakkabı. Halayda ben de öyle ayakkabılar duydum.', good: true },
        { question: 'oda', option: 'sikisti', delta: 13, reply: 'Eşinize göre sorun ayakkabıydı, bana göre kapı. Hangisini yağlayalım?' },
      ] },
      { id: 'new_derya_b', text: 'Kapıyı açma. Sürpriz.', reads: [
        { question: 'oda', option: 'sikisti', delta: 15, reply: 'Eşinize “Kapıyı açma” yazmışsınız. Kapı da duyup sıkışmış.' },
        { question: 'oda', option: 'ayakkabi', delta: 11, reply: 'Eşinize “Sürpriz” yazmışsınız. Ayak ağrısından sürpriz olmaz.' },
        { question: 'otel', option: 'ikimiz', delta: -7, reply: 'Eşinize “Sürpriz” yazmışsınız. Kuğu ikiniz içinmiş demek. Doğru, şaşırtıcı.', good: true },
      ] },
    ],
  },
  {
    id: 'new_kugu', thread: 'kugu', from: 'KUĞU DÜNYASI',
    text: 'İsimlik bizden hediye! Kuğunuzun adı nedir?',
    answers: [
      { id: 'new_kugu_a', text: '“Derya” yazın. İki kişilik.', reads: [
        { question: 'kugu', option: 'heykel', delta: 16, reply: 'Buz heykeline isimlik mi yaptırdınız? Sabaha yalnız isimlik kalır.' },
        { question: 'otel', option: 'ikimiz', delta: -8, reply: 'İsimliğe eşinizin adını yazdırmışsınız. Hoş hareket. Parası ayrı konu.', good: true },
      ] },
      { id: 'new_kugu_b', text: 'Bilmem, hediye geldi.', reads: [
        { question: 'kugu', option: 'volkan', delta: -5, reply: 'Mağazaya da “Hediye geldi” yazmışsınız. Adını bile bilmiyormuşsunuz.', good: true },
        { question: 'kugu', option: 'birikim', delta: 16, reply: 'Mağazaya “Hediye geldi” yazmışsınız, bana birikim diyorsunuz. Birikiminiz size hediye mi aldı?' },
      ] },
    ],
  },
  {
    id: 'new_ferdi', thread: 'ferdi', from: 'Sunucu Ferdi',
    text: 'Komiser peçeteye istek yazmış. “Kabinin anahtarı” diyor.',
    reads: [
      { question: 'kim', option: 'kim_ferdi', delta: -4, reply: 'O peçeteyi ben yazdım. Anahtar gelmedi. Size yazmış.', good: true },
    ],
    answers: [
      { id: 'new_ferdi_a', text: 'Ver gitsin. Ne saklıyorsun ki?', reads: [
        { question: 'kim', option: 'kim_ferdi', delta: -16, reply: 'Anahtarı “Ver gitsin” demişsiniz. Vermedi, sesi açtı.', good: true },
      ] },
      { id: 'new_ferdi_b', text: 'Oyala. Bir slov daha çal.', reads: [
        { question: 'son', option: 'ilk', delta: 10, reply: 'Ferdi diyorsunuz. Ona az önce “Oyala” yazmışsınız. Pastacıyla slov yaptım sizin yüzünüzden.' },
        { question: 'son', option: 'arkasinda', delta: 7, reply: '“Oyala” yazmışsınız. O slov benim içinmiş demek.' },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  volkan: { sent: 'Soran olursa kuğuyu düğün hediyesi diye sen getirdin.', replyFrom: 'Sağdıç Volkan', reply: 'Olur. O zaman tost makinesini geri alıyorum.' },
  grup: { sent: 'Müjde! Takılarla hepimize bir kuğu aldım. Pastadan sonra herkese birer tur.', replyFrom: 'Perihan Hanım', reply: 'İlk tur benim. Topuklularımı çıkarmam.' },
  nedim: { sent: 'Nedim Abi, polis sorarsa çikolataları olduğu gibi anlat.', replyFrom: 'Kuyumcu Nedim', reply: 'Anlatırım. Birini yedim, onu da anlatırım.' },
  derya: { sent: 'Polis sorarsa kuğuyu aylardır biriktirdiğim parayla aldım de.', replyFrom: 'Derya', reply: 'ODADAKİ TEYZE KUĞU MU' },
};

/** What the officer reads out when a kept item gives the player away. */
const evidence: CaseFile['evidence'] = {
  g1: { where: 'Düğün Komitesi', text: '“Tost makinesi getiren kapıdan döner.” Perihan Hanım' },
  g3: { where: 'Düğün Komitesi', text: '“Ferdi Abi torbayı kabinine götürdü.” Kameraman Tuncay' },
  g5: { where: 'Düğün Komitesi', text: '“Volkan’ın üstünü aradım. Torba yok, üç dilim pasta var.” Perihan Hanım' },
  v2: { where: 'Volkan’a mesajın', text: '“Takıları bozdurdum, kuğuyu aldım.”' },
  v3: { where: 'Sağdıç Volkan', text: '“Ağzım mühürlü. Kremayla.”' },
  v4: { where: 'Sağdıç Volkan', text: '“Bende torba yok, pasta var.”' },
  v5: { where: 'Sağdıç Volkan', text: '“Yarın gölde ilk sıra benim.”' },
  d1: { where: 'Kuyumcu Nedim', text: '“Getirdiğin yirmi altına baktım. On ikisi çikolata.”' },
  d4: { where: 'Kuyumcu Nedim', text: '“Gerçek olan sekizini bozdum, 80.000 hesabında.”' },
  d5: { where: 'Kuyumcu Nedim', text: '“Serap’ın düğününde de dokuz çikolata çıkmıştı. Sunucu aynıydı.”' },
  e2: { where: 'Derya’ya mesajın', text: '“İki kişilik. Pedallı. Fazlasını söylemem.”' },
  e3: { where: 'Derya', text: '“Gelin odasına neden giremiyorum? Gelin benim.”' },
  e4: { where: 'Derya’ya mesajın', text: '“Ayakkabım sıktı canım, dinleniyorum.”' },
  f3: { where: 'Sunucu Ferdi', text: '“Torba kabinimde, emin ellerde.”' },
  f5: { where: 'Sunucu Ferdi', text: '“Ben çikolatadan hiç anlamam.”' },
  k1: { where: 'KUĞU DÜNYASI', text: '“Sayın ONUR AYDIN, 80.000 TL... teslim edildi.”' },
  k2: { where: 'KUĞU DÜNYASI', text: '“Lütfen kuğuyu boynundan çekmeyiniz.”' },
  p_kugu: { where: 'Fotoğraflar', text: '“Benim kuğum, sıra yok.”' },
  p_teslimat: { where: 'Fotoğraflar', text: 'Kuğunun etiketi: “Teslim: Gelin ve Damat”' },
  p_cikolata: { where: 'Fotoğraflar', text: 'Yaldızı soyulmuş altın. İçi çikolata' },
  p_liste: { where: 'Perihan Hanım’ın defteri', text: '“20.55, torbayı Ferdi aldı.”' },
  p_fis: { where: 'Fotoğraflar', text: 'Fatura. Ad: Onur Aydın' },
  n_bahane: { where: 'Notlar', text: '“Torbayı sorarlarsa: 1. Volkan’da (kullanıldı) 2. Halayda düştü”' },
  n_plan: { where: 'Notlar', text: '“Hafta sonu 4 tur, 200 hafta.”' },
  n_hesap: { where: 'Notlar', text: '“Gerçek: 8. Çikolata: 12. Çikolataları ben koymadım.”' },
  s_volkan: { where: 'Volkan’ın sesli mesajı', text: '“Kuğuya bindim, boynu gıcırdadı!”' },
  s_tuncay: { where: 'Tuncay’ın sesli mesajı', text: '“Ferdi Abi’nin kabininde iki koli çikolata altın gördüm.”' },
  bank: { where: 'Banka', text: 'Nedim’den sana, senden KUĞU DÜNYASI’na: 80.000 TL' },
  bank_iskele: { where: 'Banka', text: '16 Eylül, Göl İskelesi: tekne yeri, 1 yıl' },
  g7: { where: 'Düğün Komitesi', text: '“Buz heykeli mi o?” Kameraman Tuncay' },
  v1: { where: 'Sağdıç Volkan', text: '“Gelinlik zor sığdı.”' },
  v6: { where: 'Sağdıç Volkan', text: '“Pastayı bulursa seni satarım.”' },
  e5: { where: 'Derya', text: '“Komiser hanım çok iyi oynuyor.”' },
  e6: { where: 'Derya', text: '“Kuğu sırasının en önüne gelmiştim. Park kapandı.”' },
  f1: { where: 'Sunucu Ferdi', text: '“Bütün düğünlerimde öyle yaparım.”' },
  f4: { where: 'Sunucu Ferdi', text: '“Bu gece açmayın, uğursuzluk getirir.”' },
  f6: { where: 'Sunucu Ferdi', text: '“Ben kuğu görmedim, siz kabin görmediniz.”' },
  f7: { where: 'Ferdi’ye mesajın', text: '“Anlaştık.”' },
  k3: { where: 'KUĞU DÜNYASI', text: '“Teslim alan: VOLKAN. Ağzı doluydu.”' },
  o1: { where: 'Göl Otel', text: '“2 yetişkin, 1 kuğu.”' },
  o4: { where: 'Göl Otel’e mesajın', text: '“Hayvan değil, tekne.”' },
  p_pasta: { where: 'Fotoğraflar', text: 'Pasta. Volkan’ın geçtiği taraf bir kat eksik' },
  n_konusma: { where: 'Notlar', text: '“Göl deme. Kuğuyu sorarlar.”' },
  n_yemin: { where: 'Notlar', text: '“Takı torbası buna dâhil mi? Birine sor.”' },
  s_anne: { where: 'Annenin sesli mesajı', text: '“Baban bizimkini takside unuttu.”' },
  s_derya: { where: 'Derya’nın sesli mesajı', text: '“Onur, kapıyı aç. Kızgın değilim.”' },
  bank_ferdi: { where: 'Banka', text: '19 Eylül, F. ŞENSES: torba güvenliği' },
  fav_volkan: { where: 'Volkan’a mesajın, az önce', text: '“Kuğuyu düğün hediyesi diye sen getirdin.”' },
  fav_grup: { where: 'Düğün Komitesi, az önce', text: '“Takılarla hepimize bir kuğu aldım.”' },
  fav_nedim: { where: 'Nedim’e mesajın, az önce', text: '“Çikolataları olduğu gibi anlat.”' },
  fav_derya: { where: 'Derya’ya mesajın, az önce', text: '“Aylardır biriktirdiğim parayla aldım de.”' },
  new_derya: { where: 'Derya, az önce', text: '“Komiser hanım seni sordu, dinleniyor dedim. İçeriden bir şey gıcırdadı.”' },
  new_derya_a: { where: 'Derya’ya mesajın, az önce', text: '“Öteki ayakkabım.”' },
  new_derya_b: { where: 'Derya’ya mesajın, az önce', text: '“Kapıyı açma. Sürpriz.”' },
  new_kugu: { where: 'KUĞU DÜNYASI, az önce', text: '“İsimlik bizden hediye! Kuğunuzun adı nedir?”' },
  new_kugu_a: { where: 'KUĞU DÜNYASI’na mesajın, az önce', text: '“‘Derya’ yazın. İki kişilik.”' },
  new_kugu_b: { where: 'KUĞU DÜNYASI’na mesajın, az önce', text: '“Bilmem, hediye geldi.”' },
  new_ferdi: { where: 'Sunucu Ferdi, az önce', text: '“Komiser peçeteye istek yazmış. ‘Kabinin anahtarı’ diyor.”' },
  new_ferdi_a: { where: 'Ferdi’ye mesajın, az önce', text: '“Ver gitsin. Ne saklıyorsun ki?”' },
  new_ferdi_b: { where: 'Ferdi’ye mesajın, az önce', text: '“Oyala. Bir slov daha çal.”' },
};

/** Independent signs that Ferdi emptied the bag first. A witness seen being coached does not count. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'p_liste'), has(p, 's_tuncay'), flagged(t, 'exposed'), flagged(t, 'booth'), p.favor === 'nedim' && !has(p, 'fav_nedim')].filter(Boolean).length;

const confess: Option = {
  id: 'itiraf',
  text: 'Ben aldım. Takı parasıyla kuğu aldım.',
  judge: (p) =>
    has(p, 'n_plan')
      ? { delta: -20, reply: 'Notlarınızda geri ödeme planı da var. Gölün donmasını bile hesaba katmışsınız.', evidence: 'n_plan', good: true, confess: true }
      : { delta: 0, reply: 'Yirmi iki yıllık polisim. Bu cümleyi ilk kez yazıyorum.', confess: true },
};

const questions: Question[] = [
  {
    id: 'telefon',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 27)
        return { text: 'Durun, başım hâlâ dönüyor... Telefonunuz kutusundan yeni çıkmış gibi. Bu akşam {n} şey silmişsiniz. Neden?', n, delta: 42 };
      if (threads[0].messages.some((m) => !has(p, m.id)))
        return { text: 'Durun, başım hâlâ dönüyor... Düğün grubundan mesaj silmişsiniz. Perihan Hanım hepsini bana halayda okudu. Ne sildiniz?', delta: 18 };
      if (n > 0) return { text: 'Durun, başım hâlâ dönüyor... “Son silinenler: {n} öğe.” Hepsi bu akşam, kendi düğününüzde. Ne sildiniz?', n };
      return { text: 'Durun, başım hâlâ dönüyor... Hiçbir şey silmemişsiniz. Ya çok dürüstsünüz ya da halay kısa sürdü. Hangisi?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'durust', text: 'Saklayacak bir şeyim yok.', judge: () => ({ delta: -5, reply: 'Kapı neden kilitliydi peki?' }) },
            { id: 'heyecan', text: 'Damadım, heyecandan aklıma gelmedi.', judge: () => ({ delta: 3, reply: 'Aklınıza ne gelmedi?' }) },
          ]
        : [
            {
              id: 'yer',
              text: 'Düğün videolarına yer açtım.',
              judge: () =>
                p.deleted.length >= 16
                  ? { delta: 10, reply: 'Kaç saatlik düğün bu?' }
                  : has(p, 'e5')
                    ? { delta: -5, reply: 'Eşiniz iyi oynadığımı yazmış. O videoyu ben de isterim.', evidence: 'e5', good: true }
                    : { delta: 0, reply: 'Olabilir. Halay tek başına bir saat tutar.' },
            },
            {
              id: 'yok',
              text: 'Hiçbir şey silmedim.',
              judge: () => ({ delta: 18, reply: 'Ekranda sayı yazıyor Onur Bey.' }),
            },
            {
              id: 'surpriz',
              text: 'Eşime balayı sürprizi var, onları sildim.',
              judge: () =>
                has(p, 'e1') && has(p, 'e2')
                  ? { delta: -5, reply: 'Eşinize pedallı bir şey vaat etmişsiniz. Peki, sormuyorum. Şimdilik.', evidence: 'e2', good: true }
                  : { delta: 12, reply: 'Eşinizle yazışmanızı da silmişsiniz. Kapının arkasından ses geliyor: “Ne sürprizi?”' },
            },
          ],
  },
  {
    id: 'torba',
    ask: () => ({ text: 'Yirmi altınlık takı torbası nerede?' }),
    options: (p) => [
      {
        id: 'sagdic',
        text: 'Sağdıcım Volkan’da.',
        judge: () => {
          const claim = 'sagdic';
          if (has(p, 'n_bahane')) return { delta: 28, reply: 'Volkan... Listede bir numara. Yanında da “kullanıldı” yazıyor.', evidence: 'n_bahane', claim };
          if (has(p, 'v4')) return { delta: 24, reply: 'Volkan size de söylemiş. Onda pasta var.', evidence: 'v4', claim };
          if (has(p, 'd1')) return { delta: 16, reply: 'Torba Volkan’daysa Nedim Bey kimin getirdiği altınlara bakmış?', evidence: 'd1', claim };
          return { delta: 6, reply: 'Kaynananız üstünü aramış, pasta çıkmış. Ben de arayacağım. Pasta için.', claim };
        },
      },
      {
        id: 'dustu',
        text: 'Halayda düşürdüm.',
        judge: () => {
          const claim = 'dustu';
          if (has(p, 'n_bahane')) return { delta: 28, reply: 'Bu da listede iki numara. Üç numara çiçekçi. Ona da soralım mı?', evidence: 'n_bahane', claim };
          if (has(p, 'd1')) return { delta: 20, reply: 'Düşen torbayı Nedim Bey’e siz mi götürdünüz?', evidence: 'd1', claim };
          return { delta: 12, reply: 'O halayda beş tur döndüm Onur Bey. Yerde bir tek takma tırnak vardı.', claim };
        },
      },
      {
        id: 'eksik',
        text: 'Torbada yirmi altın yoktu ki. Sekizi altın, on ikisi çikolataydı.',
        judge: () => {
          if (has(p, 'fav_nedim')) return { delta: 8, reply: 'Az önce Nedim Bey’e ne anlatacağını yazmışsınız. Şahidi siz hazırlıyorsunuz yani.', evidence: 'fav_nedim' };
          if (has(p, 'p_cikolata')) return { delta: -10, reply: 'Fotoğrafını da çekmişsiniz. Yaldızın altı çikolata. Peki altın olan sekizi nerede?', evidence: 'p_cikolata', good: true };
          if (has(p, 'n_hesap')) return { delta: 4, reply: 'Bunu not almışsınız ama kimseye söylememişsiniz. Neden?', evidence: 'n_hesap' };
          if (p.favor === 'nedim') return { delta: -4, reply: 'Nedim Bey de az önce aynısını anlattı. Ağzının kenarında kanıt vardı.', good: true };
          return { delta: 12, reply: 'Kaynananız yirmi altın saymış. Sizin elinizde çikolata var mı?' };
        },
      },
      confess,
    ],
  },
  {
    id: 'kimin',
    ask: (p) =>
      has(p, 'fav_grup')
        ? { text: 'Gruba takılarla kuğu aldığınızı yazmışsınız. O takılar kimindi?', evidence: 'fav_grup', delta: 8 }
        : has(p, 'n_yemin')
          ? { text: 'Evlilik yemininizin altına “Takı torbası buna dâhil mi?” yazmışsınız. Dâhil mi?', evidence: 'n_yemin', delta: 5 }
          : { text: 'O torbadaki altınlar kimin sayılır?' },
    options: (p) => [
      {
        id: 'bizim',
        text: 'İkimizin. Evlendik.',
        judge: () =>
          has(p, 'n_yemin')
            ? { delta: -7, reply: 'Seninki benim, benimki senin. Yirmi şahit var. Hukukçu değilim ama güzel yemin.', evidence: 'n_yemin', good: true }
            : { delta: 5, reply: 'Öbür yarısı kapının dışında. Ona sordunuz mu?' },
      },
      {
        id: 'emanet',
        text: 'Kimin olduğu önemli değil. Ben kaybolmasın diye sakladım.',
        judge: () =>
          has(p, 's_anne')
            ? { delta: -7, reply: 'Babanız takside unutmuş. Anneniz otuz yıldır anlatıyormuş. Tedbirinizi anlıyorum.', evidence: 's_anne', good: true }
            : { delta: 7, reply: 'Gayet güvende. Kimse bulamıyor.' },
      },
      {
        id: 'misafir',
        text: 'Misafirlerin. Bir şey eksikse yerine koyarım.',
        judge: () =>
          has(p, 'n_plan')
            ? { delta: 18, reply: 'Sekiz yılda, turu 100 liradan. Eksiğin ne kadar olduğunu ben daha söylemedim.', evidence: 'n_plan' }
            : { delta: 3, reply: 'Misafirler bu akşam istiyor. Biri sıraya bile girmiş.' },
      },
    ],
  },
  {
    id: 'kugu',
    ask: (p) =>
      has(p, 'k1')
        ? { text: 'Köşede iri bir hanım oturuyor, başında duvak. Selam verdim, almadı. Telefonunuzda da bir kuğu teslimatı var. Kim bu?', evidence: 'k1', delta: 10 }
        : has(p, 'k2')
          ? { text: 'Köşede iri bir hanım oturuyor, başında duvak. Boynu çok uzun. Size de “boynundan çekmeyiniz” diye yazmışlar. Kim bu?', evidence: 'k2', delta: 8 }
          : { text: 'Köşede iri bir hanım oturuyor, başında duvak. Selam verdim, almadı. Kim bu?' },
    options: (p) => [
      {
        id: 'birikim',
        text: 'O bir kuğu. Kendi birikimimle aldım.',
        judge: () => {
          const claim = 'birikim';
          if (has(p, 'fav_derya')) return { delta: 28, reply: 'Eşinize ne diyeceğini siz yazmışsınız.', evidence: 'fav_derya', claim };
          if (has(p, 'bank')) return { delta: 24, reply: 'Birikiminiz bu akşam Nedim Bey’den gelmiş, aynı akşam kuğuya gitmiş.', evidence: 'bank', claim };
          if (has(p, 'd4')) return { delta: 22, reply: 'Bu birikim sekiz çeyrek mi? Nedim Bey bozmuş.', evidence: 'd4', claim };
          if (p.favor === 'derya') return { delta: -12, reply: 'Eşiniz kapıdan bağırdı: “AYLARDIR BİRİKTİRDİ!” Sonra da “Teyze sanmıştım” dedi.', good: true, claim };
          if (has(p, 'e2')) return { delta: -8, reply: 'Perşembe günü eşinize yazmışsınız. İki kişilik, pedallı. Düğünden önce. Tutuyor.', evidence: 'e2', good: true, claim };
          return { delta: 8, reply: 'İnsan ev için biriktirir, araba için biriktirir. Neyse, not aldım.', claim };
        },
      },
      {
        id: 'volkan',
        text: 'O bir kuğu. Volkan’ın düğün hediyesi.',
        judge: () => {
          const claim = 'volkan';
          if (has(p, 'fav_volkan')) return { delta: 28, reply: 'Bunu Volkan’a on dakika önce siz öğretmişsiniz.', evidence: 'fav_volkan', claim };
          if (has(p, 'p_fis')) return { delta: 24, reply: 'Volkan’ın hediyesinin faturası neden size kesilmiş?', evidence: 'p_fis', claim };
          if (p.favor === 'volkan') return { delta: -14, reply: 'Volkan’a sordum. “Kuğu benden” dedi, koltuğunun altında tost makinesiyle uzaklaştı.', good: true, claim };
          return { delta: 14, reply: 'Volkan’a sordum. “Ben tost makinesi getirdim” dedi. Kaynananız duydu.', claim };
        },
      },
      {
        id: 'ortak',
        text: 'O bir kuğu. Hepimizin. Pastadan sonra herkes binecek.',
        judge: () => {
          const claim = 'ortak';
          if (has(p, 'p_kugu')) return { delta: 22, reply: 'Hepinizin, öyle mi? Fotoğrafın altına ne yazmışsınız?', evidence: 'p_kugu', claim };
          if (p.favor === 'grup') return { delta: -16, reply: 'Gruba da duyurmuşsunuz. Kapıda can yeleğiyle bekleyen hanım o yüzdenmiş.', evidence: has(p, 'fav_grup') ? 'fav_grup' : undefined, good: true, claim };
          if (has(p, 'p_teslimat')) return { delta: -8, reply: 'Etikette “Gelin ve Damat” yazıyor. En azından yarısı eşinizin. Tutuyor.', evidence: 'p_teslimat', good: true, claim };
          return { delta: 12, reply: 'Bunu sizden başka bilen var mı?', claim };
        },
      },
      {
        id: 'heykel',
        text: 'O bir buz heykeli.',
        judge: () => {
          const claim = 'heykel';
          if (has(p, 'k1')) return { delta: 20, reply: 'Teslimat mesajında pedallı tekne yazıyor. Buzdan pedal mı yaptılar?', evidence: 'k1', claim };
          if (has(p, 'g7')) return { delta: -8, reply: 'Kameraman da heykel sanmış. İyi iş. Yarım saattir bir damla erimemiş.', evidence: 'g7', good: true, claim };
          return { delta: 13, reply: 'Selam verirken elini sıktım. Plastikti.', claim };
        },
      },
    ],
  },
  {
    id: 'oda',
    ask: (p) => ({ text: 'Eşiniz kendi odasına girememiş. Düğünün ortasında, kilitli kapının arkasında ne yapıyordunuz?', evidence: has(p, 'e3') ? 'e3' : undefined }),
    options: (p, t) => [
      {
        id: 'ayakkabi',
        text: 'Ayakkabım sıktı, dinleniyordum.',
        judge: () => {
          if (has(p, 's_volkan')) return { delta: 20, reply: 'Ayakkabınızın boynu mu gıcırdıyor?', evidence: 's_volkan' };
          if (has(p, 'e4')) return { delta: -4, reply: 'Eşinize de öyle yazmışsınız. Benimkiler de sıkıyor, halaydan beri.', evidence: 'e4', good: true };
          return { delta: 5, reply: 'Ayağınızda terlik var.' };
        },
      },
      {
        id: 'deneme',
        text: 'Kuğuya biniyordum. Çocukken sıra bana gelmemişti.',
        judge: () => {
          if (has(p, 'bank_iskele')) return { delta: 12, reply: 'Çarşambadan tekne yeri tutmuşsunuz. Çocukluk hayali için epey planlı.', evidence: 'bank_iskele' };
          if (claimed(t, 'heykel')) return { delta: 14, reply: 'Buz heykeline mi bindiniz? Bu kıyafetle?' };
          if (claimed(t, 'ortak')) return { delta: 6, reply: 'Hani herkes pastadan sonra binecekti?' };
          return { delta: 0, reply: 'Bana da gelmemişti. Bunu tutanağa yazmıyorum.' };
        },
      },
      {
        id: 'kaynana',
        text: 'Kaynanamdan saklanıyordum.',
        judge: () =>
          has(p, 'g1')
            ? { delta: -8, reply: 'Tost makinesi getireni kapıdan çeviren hanım mı? Anlıyorum. Ben de biraz burada durayım.', evidence: 'g1', good: true }
            : { delta: 8, reply: 'Bana çok tatlı davrandı. İnsan ondan neden saklansın?' },
      },
      {
        id: 'sikisti',
        text: 'Kapı sıkışmış.',
        judge: () => {
          if (has(p, 'e4')) return { delta: 12, reply: 'Eşinize “ayakkabım sıktı” yazmışsınız. Kapı mı sıktı, ayakkabı mı?', evidence: 'e4' };
          if (has(p, 'v1')) return { delta: -5, reply: 'Volkan’a göre gelinlik bile zor sığmış. Dar kapı. Kuğu kısmına ayrıca geleceğim.', evidence: 'v1', good: true };
          return { delta: 4, reply: 'Olabilir. Pervazda beyaz boya var. Kanat biçiminde.' };
        },
      },
    ],
  },
  {
    id: 'otel',
    ask: (p) =>
      has(p, 'o1')
        ? { text: 'Oteliniz yazmış: “2 yetişkin, 1 kuğu.” Balayınız nasıl bir şey olacaktı?', evidence: 'o1', delta: 7 }
        : { text: 'Balayına nereye gidiyorsunuz?' },
    options: (p, t) => [
      {
        id: 'ikimiz',
        text: 'Göle. Kuğu ikimiz için.',
        judge: () => {
          if (has(p, 'p_kugu')) return { delta: 18, reply: 'Fotoğrafın altına “Benim kuğum, sıra yok” yazmışsınız. Eşiniz de mi binemiyor?', evidence: 'p_kugu' };
          if (has(p, 'e6')) return { delta: -8, reply: 'Eşiniz dokuz yaşında sıranın en önündeymiş, park kapanmış. Bunu unutmamışsınız.', evidence: 'e6', good: true, flag: 'together' };
          return { delta: 6, reply: 'Eşinizin bundan haberi var mı? Kapıdan pek öyle gelmiyor.' };
        },
      },
      {
        id: 'onceden',
        text: 'Kuğuyu düğünden önce kafaya koymuştum.',
        judge: () => {
          if (claimed(t, 'volkan')) return { delta: 14, reply: 'Volkan’ın sürpriz hediyesini mi?' };
          if (claimed(t, 'birikim') && has(p, 'bank_iskele')) return { delta: -6, reply: 'Tekne yerini çarşamba tutmuşsunuz. Takılar cumartesi takıldı. Bu işinize yarıyor.', evidence: 'bank_iskele', good: true };
          if (claimed(t, 'birikim')) return { delta: -2, reply: 'Biriktiren insan plan yapar. Kâğıdı var mı? Neyse.' };
          return { delta: 8, reply: 'Demek kuğu belliydi, bir tek parası eksikti.' };
        },
      },
      has(p, 'o1')
        ? {
            id: 'yazim',
            text: 'Otel yanlış yazmış.',
            judge: () =>
              has(p, 'o4')
                ? { delta: 14, reply: 'Altında siz düzeltmişsiniz: “Hayvan değil, tekne.”', evidence: 'o4' }
                : { delta: -4, reply: 'Olur. Beni de bir kere “2 yetişkin, 1 at” diye yazmışlardı.', evidence: 'o1', good: true },
          }
        : {
            id: 'surpriz',
            text: 'Sürpriz. Söyleyemem.',
            judge: () => ({ delta: 2, reply: 'Bu gece herkes sürpriz diyor. Ben sevmem.' }),
          },
    ],
  },
  {
    id: 'volkan',
    ask: (p) => {
      if (has(p, 'v2')) return { text: 'Volkan’a yazdığınız şu cümleyi bana bir daha okur musunuz?', evidence: 'v2', delta: 48 };
      if (!has(p, 'v1') || !has(p, 'v3')) return { text: 'Volkan’la konuşmanızda koca bir boşluk var. Sağdıcınız bu işin neresinde?', delta: 3 };
      return { text: 'Volkan ağzının mühürlü olduğunu yazmış. Kremayla. Neyi saklıyor?', evidence: 'v3', delta: 8 };
    },
    options: (p, t) => [
      {
        id: 'saka',
        text: 'Biz öyle şakalaşırız.',
        judge: () => (has(p, 'v2') ? { delta: 8, reply: 'Kaynananız gülmedi.' } : { delta: 0, reply: 'Sağdıç şakası. Her düğüne bir tane düşer.' }),
      },
      {
        id: 'sat',
        text: 'Altınları alan Volkan. Ben onu koruyordum.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'bank')) return { delta: 18, reply: 'Para sizin hesabınızdan geçmiş. Volkan’ın değil.', evidence: 'bank', flag };
          if (has(p, 'd4')) return { delta: 18, reply: 'Nedim Bey parayı kime gönderdiğini biliyor. Size.', evidence: 'd4', flag };
          if (claimed(t, 'birikim')) return { delta: 16, reply: 'Az önce kendi birikiminizdi. Karar verin.', flag };
          if (has(p, 'v6')) return { delta: 14, reply: 'Pasta bulunursa sizi satacağını yazmış. Pasta bulundu. On dakikadır anlatıyor.', evidence: 'v6', flag };
          if (has(p, 's_volkan')) return { delta: -18, reply: 'Ses kaydında kuğunun üstünde kendisi. Bir de duvakla gizlemiş. Suçlu davranışı.', evidence: 's_volkan', good: true, flag };
          if (has(p, 'k3')) return { delta: -13, reply: 'Kuğuyu da o teslim almış. Ağzı doluymuş. Tarif tutuyor.', evidence: 'k3', good: true, flag };
          if (has(p, 'p_pasta')) return { delta: -10, reply: 'Bu pasta fotoğrafında bir kat eksik. Adam almaya küçükten başlamış.', evidence: 'p_pasta', good: true, flag };
          if (claimed(t, 'sagdic')) return { delta: -12, reply: 'Baştan beri Volkan diyorsunuz. Pastayı da açıklar.', good: true, flag };
          return { delta: -6, reply: 'Hangi masada oturuyor? Pastaya en yakın olan mı?', flag };
        },
      },
      {
        id: 'gol',
        text: 'Yarın göle gideceğiz, o kadar.',
        judge: () =>
          has(p, 'n_konusma')
            ? { delta: 12, reply: 'Konuşmanıza not düşmüşsünüz: “Göl deme. Kuğuyu sorarlar.” Dediniz. Soruyorum.', evidence: 'n_konusma' }
            : has(p, 'v5')
              ? { delta: -4, reply: 'Evet, sırasını bile yazmış. Balayına sağdıçla gidiyorsunuz. Suç değil.', evidence: 'v5', good: true }
              : { delta: 6, reply: 'Gölle ilgili bir şey göremiyorum. Onu da mı sildiniz?' },
      },
    ],
  },
  {
    id: 'cikolata',
    when: (p) => has(p, 'd1') || has(p, 'p_cikolata') || has(p, 'n_hesap'),
    ask: (p) => {
      if (has(p, 'd1')) return { text: 'Nedim Bey size on ikisinin çikolata olduğunu yazmış. Bunu bana açıklar mısınız?', evidence: 'd1', delta: 4 };
      if (has(p, 'p_cikolata')) return { text: 'Kendi düğününüzde bir altın soymuşsunuz ve fotoğrafını çekmişsiniz. İçi çikolata. Nedir bu?', evidence: 'p_cikolata', delta: 4 };
      return { text: 'Notlarınızda çikolata sayısı var. On iki. İnsan kendi düğününde neden çikolata sayar?', evidence: 'n_hesap', delta: 4 };
    },
    options: (p) => [
      {
        id: 'seker',
        text: 'Nikâh şekeri.',
        judge: () =>
          has(p, 'd1')
            ? { delta: 12, reply: 'Nikâh şekerini Nedim Bey’e mi saydırdınız?', evidence: 'd1' }
            : { delta: -3, reply: 'Bana badem verdiler.', good: true },
      },
      {
        id: 'sahte',
        text: 'Altınların çoğunu biri çikolatayla değiştirmiş.',
        judge: () => {
          const evidence = has(p, 'd1') ? 'd1' : has(p, 'p_cikolata') ? 'p_cikolata' : undefined;
          if (!evidence && has(p, 'f4')) return { delta: -2, reply: 'Ferdi de size “Bu gece açmayın” yazmış. İnsan bir torbayı neden açtırmaz?', evidence: 'f4', good: true, flag: 'swap' };
          return evidence
            ? { delta: -8, reply: 'Öyle görünüyor. Bu artık yalnız sizin meseleniz değil.', evidence, good: true, flag: 'swap' }
            : { delta: 10, reply: 'Bunu yalnız bir not söylüyor. Onu da siz yazmışsınız.' };
        },
      },
      {
        id: 'cocuk',
        text: 'Çocuklar için almıştık.',
        judge: () => ({ delta: 8, reply: 'Davetiyede “çocuksuz düğün” yazıyor. Altı da çizili.' }),
      },
    ],
  },
  {
    id: 'kim',
    when: (_, t) => flagged(t, 'swap'),
    ask: (p) => ({ text: 'Torba size gelmeden önce kimin elindeydi?', evidence: has(p, 'f3') ? 'f3' : has(p, 'g3') ? 'g3' : undefined }),
    options: (p) => [
      {
        id: 'kim_volkan',
        text: 'Volkan’ın.',
        judge: () => ({ delta: 10, reply: 'Volkan torbaya çikolata koymaz. Torbadan çikolata yer.' }),
      },
      {
        id: 'kim_ferdi',
        text: 'Sunucu Ferdi’nin.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 'f5')) return { delta: -14, reply: 'Çikolatadan hiç anlamadığını yazmış. Ona çikolatadan bahseden olmamış ki.', evidence: 'f5', good: true, flag };
          if (has(p, 'd5')) return { delta: -12, reply: 'Geçen ay başka düğün, aynı çikolata, aynı sunucu. Adam turneye çıkmış.', evidence: 'd5', good: true, flag };
          if (has(p, 'f1')) return { delta: -9, reply: 'Torbayı kendisi istemiş, hem de salıdan. “Bütün düğünlerimde” demiş. Bütün düğünlerine bakarız.', evidence: 'f1', good: true, flag };
          if (has(p, 'bank_ferdi')) return { delta: -7, reply: 'Ona “torba güvenliği” diye para da ödemişsiniz. Torba soyulmuş, faturası sizde.', evidence: 'bank_ferdi', good: true, flag };
          return { delta: 10, reply: 'Beni mikrofondan “sürpriz konuğumuz” diye tanıtan adam mı? Gösterecek bir şeyiniz var mı?' };
        },
      },
      {
        id: 'kim_perihan',
        text: 'Kaynanamın.',
        judge: () => ({ delta: 8, reply: 'Kapının arkasından ses geldi: “Ben yirmi saydım!”' }),
      },
    ],
  },
  {
    id: 'anlasma',
    when: (p) => has(p, 'f6') || has(p, 'f7'),
    ask: (p) => {
      if (!has(p, 'f6')) return { text: 'Sunucuya “Anlaştık” yazmışsınız. Üstündeki mesaj yok. Neye anlaştınız?', evidence: 'f7', delta: 12 };
      if (has(p, 'f7')) return { text: 'Ferdi “Ben kuğu görmedim, siz kabin görmediniz” demiş. Siz de “Anlaştık” yazmışsınız. Neye anlaştınız?', evidence: 'f7', delta: 12 };
      return { text: 'Ferdi size bir anlaşma teklif etmiş. Cevap vermemişsiniz. Kabinde ne var?', evidence: 'f6', delta: 5 };
    },
    options: (p, t) => [
      {
        id: 'kabin',
        text: 'Bana değil, kabine bakın.',
        judge: () => {
          if (has(p, 'f7')) return { delta: 8, reply: 'Bakacağım. Kabini görmemeye söz veren sizsiniz, ben değilim.', evidence: 'f7' };
          if (!flagged(t, 'swap')) return { delta: 5, reply: 'Kabinde ne arayayım? Bana bir sebep söylemediniz.' };
          return { delta: -9, reply: 'Çikolatadan sonra o kabini ben de merak ettim. Bir memur gönderdim. Halaya girdi, çıkınca bakacak.', evidence: 'f6', good: true, flag: 'booth' };
        },
      },
      {
        id: 'sarki',
        text: 'İlk dansın şarkısını konuşuyorduk.',
        judge: () =>
          has(p, 'f6')
            ? { delta: 9, reply: '“Ben kuğu görmedim.” Bilmiyorum bu şarkıyı.', evidence: 'f6' }
            : { delta: -3, reply: 'Gelirken çalıyordu. Yavaştı, halay yine de durmadı.' },
      },
      {
        id: 'gizli',
        text: 'Kuğu gizli değil ki. Gizleyecek bir şeyim yok.',
        judge: () =>
          claimed(t, 'ortak') || claimed(t, 'heykel')
            ? { delta: -5, reply: 'Doğru, köşede duruyor, bana da anlattınız. Saklanan Ferdi’ymiş.', good: true }
            : { delta: 2, reply: 'Üstünde duvak var Onur Bey.' },
      },
    ],
  },
  {
    id: 'derya',
    ask: (p) =>
      has(p, 's_derya')
        ? { text: 'Eşiniz sesli mesaj bırakmış. Kızgın değilmiş, pastadan sonra kızacakmış. Kapıyı açayım mı?', evidence: 's_derya' }
        : { text: 'Eşiniz hâlâ kapıda. Gelinlikle yere oturmuş. Açayım mı?' },
    options: (p, t) => [
      {
        id: 'ac',
        text: 'Açın. Kuğuyu görsün.',
        judge: () => {
          if (flagged(t, 'together')) return { delta: -8, reply: 'Derya girdi, kuğuya baktı. “Sıra var mı?” dedi. Yok dedim.', evidence: 'e6', good: true, flag: 'bride' };
          if (has(p, 's_derya')) return { delta: -2, reply: 'Derya girdi, kuğuya baktı, saatine baktı. “Pastadan sonra” dedi.', evidence: 's_derya', good: true };
          return { delta: 9, reply: 'Derya girdi. “Bu teyze kim?” dedi. Sonra boynunu gördü. Sonra size baktı.' };
        },
      },
      {
        id: 'ugursuz',
        text: 'Açmayın. Düğünden önce gelini görmek uğursuzluk.',
        judge: () => ({ delta: 5, reply: 'Evlendiniz Onur Bey. Üç saat oldu.' }),
      },
      {
        id: 'duvak',
        text: 'Bir dakika, duvağı düzelteyim.',
        judge: () =>
          has(p, 's_volkan')
            ? { delta: 10, reply: 'Volkan örtmüş, siz düzeltiyorsunuz. İyi ekipsiniz.', evidence: 's_volkan' }
            : { delta: 1, reply: 'Onunki düzgün. Sizin papyon eğri.' },
      },
    ],
  },
  {
    id: 'son',
    ask: () => ({ text: 'Son kez soruyorum. Dışarıda yirmi misafir taktığı altını soruyor. Kim aldı?' }),
    options: (p, t) => [
      {
        id: 'arkasinda',
        text: 'Anlattığım gibi. Sözümün arkasındayım.',
        judge: () => {
          const stories = new Set(t.claims.filter((c) => c !== 'sagdic' && c !== 'dustu')).size;
          const loose = claimed(t, 'dustu') || (claimed(t, 'sagdic') && !flagged(t, 'framed')) || (claimed(t, 'birikim') && flagged(t, 'framed'));
          if (stories === 1 && !loose) return { delta: -6, reply: 'Baştan beri aynı şeyi söylediniz.', good: true };
          return { delta: 12, reply: 'Hangisinin arkasındasınız? Bir torba için çok hikâye dinledim.' };
        },
      },
      {
        id: 'sevmedi',
        text: 'Kaynanam beni hiç istemedi. Her şey bundan.',
        judge: () =>
          has(p, 'g5')
            ? { delta: -9, reply: 'Düğünün ortasında sağdıcınızın üstünü aramış, evet. Sıradaki sizdiniz herhâlde.', evidence: 'g5', good: true }
            : { delta: 12, reply: 'Böyle bir şey göremiyorum. Kadın size pasta ayırmış.' },
      },
      {
        id: 'ilk',
        text: 'Torbaya ilk el atan ben değilim. On iki altını Ferdi’ye sorun.',
        judge: () => {
          const n = proofs(p, t);
          const evidence = has(p, 's_tuncay') ? 's_tuncay' : has(p, 'p_liste') ? 'p_liste' : undefined;
          if (n >= 3) return { delta: -30, reply: 'Hepsini yan yana koyunca tek bir yere çıkıyor. Sunucu kabinine.', evidence, good: true, flag: 'turned' };
          if (n === 2) return { delta: -6, reply: 'İki şey aynı kabini gösteriyor ama yetmez. Yine de not aldım.', evidence, good: true };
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
    body: 'Komiser Selma çıkarken yine halaya yakalandı, iki tur sürdü. Perihan Hanım adını deftere kırmızıyla yazdı. Ama kuğu senin. Boynundan çekme.',
  },
  sagdic: {
    title: 'Suç sağdıca kaldı',
    body: 'Volkan’ı pastanın başından aldılar. Dördüncü dilimi bitirmesini beklediler. Giderken “Ağzım hâlâ mühürlü” dedi. Göldeki sırası sana kaldı.',
  },
  ortak: {
    title: 'Kuğu herkesin oldu',
    body: 'Kuğuyu salonun süs havuzuna indirdiler. Perihan Hanım ilk tura çıktı, hâlâ inmedi. Sen yirmi birinci sıradasın.',
  },
  ferdi: {
    title: 'Sunucuya alkış',
    body: 'Ferdi’nin kabininden kayıp on iki altın çıktı. Kelepçe takılırken alışkanlıkla mikrofona eğildi: “Emniyetten sunucumuza bir çift bilezik!” Salon alkışladı. Kuğuyu soran olmadı.',
  },
  ikisi: {
    title: 'İki suçlu, bir kuğu',
    body: 'Sen sekiz altını anlattın, Ferdi on ikisini. Borç bitene kadar misafirleri gölde gezdiriyorsunuz. Sen pedal çeviriyorsun, Ferdi ördekleri anons ediyor.',
  },
  balayi: {
    title: 'Balayı erken başladı',
    body: 'Derya duvağını kuğudan geri aldı, öne oturdu. Komiser Selma’ya “Para ikimizindi” dedi. Gece yarısı göldeydiniz, pedalı sen çevirdin. Perihan Hanım iskelede defteriyle bekliyor.',
  },
  itiraf: {
    title: 'Doğruyu söyledin',
    body: 'Torba kuğunun koltuğunun altından çıktı, içinde on bir çikolata vardı. Derya önce sana, sonra kuğuya baktı. Balayına kuğuyla çıktı. Sen kıyıdan el salladın.',
  },
  karakol: {
    title: 'Karakola gidiyorsun',
    bad: true,
    body: 'Polis arabasına damatlıkla bindin. Biri arkasına “Yeni evliyiz” yazısını asmıştı, kimse sökmedi. Kuğuyu delil diye çektiler. Boynundan.',
  },
};

export const dugun: CaseFile = {
  id: 'dugun',
  title: 'Takı Torbası',
  teaser: 'Damat sensin. Düğündeki altın torbası kayıp ve en son sende görüldü.',
  price: '2,99 $',
  intro: [
    'Damat Onur’sun. Takı torbasındaki sekiz altını bozdurup kendine kuğu şeklinde bir pedallı tekne aldın. Üstelik torbaya ilk el atan sen değilsin. Kaynanan polisi aradı.',
    'Gelin odası pistin öbür ucunda. Polis karşıya geçmek istedikçe halay onları içine çekiyor. O sırada telefonundaki delilleri ayıkla. Hepsini silersen de anlarlar.',
  ],
  owner: 'Onur’un telefonu',
  clock: '22.05',
  arrival: { steps: 5, at: 'Polis halayın {n}. turunda', waiting: 'Polis pistin kenarında bekliyor', delay: 'Halay başı mendili polise verdi', late: 'Süren doldu. Halay bitti, telefon elinde, kuğu köşede.' },
  threads, photos, notes, voices, balance: '312 TL', bank, favors, live, evidence, questions: withLive(questions, live), endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'ikisi' : 'itiraf';
    if (t.suspicion >= ARREST_AT) return 'karakol';
    if (flagged(t, 'turned')) return 'ferdi';
    // A written confession she has read cannot be talked away; only a bigger thief distracts her.
    if (t.caughtBy.includes('v2')) return 'karakol';
    if (flagged(t, 'framed')) return 'sagdic';
    if (claimed(t, 'ortak')) return 'ortak';
    if (flagged(t, 'bride')) return 'balayi';
    return 'yirttin';
  },
};
