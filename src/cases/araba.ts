import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'grup',
    name: 'Mavi Vadi Evleri',
    sub: '62 hane',
    group: true,
    color: '#3F55E0',
    messages: [
      { id: 'g1', from: 'Orhan Bey, yönetici', text: 'Havuz sezonu bitti. Kapısını bizzat kilitledim. Havuza hiçbir cisim atılmayacaktır.', time: '12.00' },
      { id: 'g2', from: 'Nermin Hanım, 7 numara', text: 'Orhan Bey, havuzda bir araba var. Araba cisme giriyor mu?', time: '17.24' },
      { id: 'g3', from: 'Orhan Bey, yönetici', text: 'Yönetmelikte şişme yatak, top ve köpek yazıyor. Arabaya bakıyorum.', time: '17.31' },
      { id: 'g4', from: 'ben', text: 'Ben de şimdi gördüm. Çok üzüldüm. Kimin acaba?', time: '17.33' },
      { id: 'g5', from: 'Nermin Hanım, 7 numara', text: 'Sizin kayınvalidenin Kuğu’su Tolga Bey. Üstünde dantel yüzüyor.', time: '17.35' },
      { id: 'g7', from: 'Orhan Bey, yönetici', text: 'Havuz kapısı kilitliydi. Kilitli kapıdan araba geçirmek yasaktır, dolayısıyla geçmemiştir.', time: '17.40' },
      { id: 'g8', from: 'Nermin Hanım, 7 numara', text: 'Kırılan bir şey yok Orhan Bey. Kapı ardına kadar açık.', time: '17.42' },
      { id: 'g6', from: 'Orhan Bey, yönetici', text: 'Polis site kapısında, ziyaretçi kartı düzenleniyor. Hız sınırı onlar için de 10.', time: '18.36' },
    ],
  },
  {
    id: 'kayinvalide',
    name: 'Müzeyyen Hanım',
    sub: 'yolda, geliyor',
    color: '#A8506B',
    messages: [
      { id: 'm1', from: 'Müzeyyen Hanım', text: 'Ben kaplıcaya gidiyorum. Kuğu garajda, anahtarı mavi vazoda. Dokunma diye yazıyorum.', time: 'Per 09.10' },
      { id: 'm2', from: 'ben', text: 'Aklımdan bile geçmez anneciğim.', time: 'Per 09.12' },
      { id: 'm3', from: 'Müzeyyen Hanım', text: 'İyi dantelleri eve aldım, arabaya eskisini serdim. Sebebini sorma.', time: 'Per 09.15' },
      { id: 'm4', from: 'Müzeyyen Hanım', text: 'Bayram diye birine 3.000 lira gönder. Çiçek parası. Sebebini sorma.', time: 'Cum 11.20' },
      { id: 'm5', from: 'Müzeyyen Hanım', text: 'Bugün akşama kadar garaja girme. Sebebini sorma.', time: '13.40' },
      { id: 'm6', from: 'Müzeyyen Hanım', text: 'Havuzda ne demek? Çalınan araba havuzda ne arar? Geliyorum.', time: '17.50' },
      { id: 'm7', from: 'Müzeyyen Hanım', text: 'Bagajda bir emanetim var. Kimse açmasın. Sebebini sorma.', time: '18.12' },
    ],
  },
  {
    id: 'cenk',
    name: 'Kayınço Cenk',
    sub: 'çevrimiçi',
    color: '#C46A3B',
    messages: [
      { id: 'c1', from: 'Kayınço Cenk', text: 'Enişte, Kuğu’nun anahtarı vazoda. Ben her gece alıyorum. Geçen hafta kilometresi azaldı, üstüne gitmedim.', time: 'Cum 23.10' },
      { id: 'c2', from: 'ben', text: 'Kuğu’yu aldım. Bir tur atıp yerine koyacağım, annene söyleme.', time: '16.08' },
      { id: 'c3', from: 'Kayınço Cenk', text: 'Söylemem. Benzin al, ben depoyu boş bıraktım.', time: '16.09' },
      { id: 'c4', from: 'Kayınço Cenk', text: 'Grubu gördüm. Ben şehir dışındayım. Dünden beri. Sorarlarsa önceki günden beri.', time: '17.45' },
      { id: 'c5', from: 'Kayınço Cenk', text: 'Şehir dışındayım ama havuz buradan çok kötü görünüyor.', time: '18.30' },
    ],
  },
  {
    id: 'usta',
    name: 'Şerif Usta',
    sub: 'son görülme 17.31',
    color: '#5B6C8F',
    messages: [
      { id: 'u1', from: 'Şerif Usta', text: 'Abi Kuğu’nun motoru bitmiş. Masrafı 140.000. Kayınvalidene ben söyleyemem, çocuklarım var.', time: '3 Eyl' },
      { id: 'u2', from: 'Şerif Usta', text: 'Kayınvaliden uğradı. 214.000 kilometreyi 41.000 yapalım dedi. Ben yapmadım, yapanı bulmuş.', time: '11 Eyl' },
      { id: 'u3', from: 'ben', text: 'Usta ben bunu duymamış olayım.', time: '11 Eyl' },
      { id: 'u4', from: 'ben', text: 'Usta, havuza düşen araba kuruyunca çalışır mı? Bir arkadaş soruyor.', time: '17.28' },
      { id: 'u5', from: 'Şerif Usta', text: 'Arkadaşın arabasında dantel var mı abi?', time: '17.30' },
    ],
  },
  {
    id: 'nermin',
    name: 'Nermin Hanım, 7 numara',
    sub: 'perdenin arkasında',
    color: '#8A7440',
    messages: [
      { id: 'l1', from: 'Nermin Hanım, 7 numara', text: 'Tolga Bey, Orhan Bey yine havuzda. Her gece on birde giriyor. Kimseye söylemedim, yalnız size ve altı kişiye.', time: 'Cmt 23.20' },
      { id: 'l2', from: 'ben', text: 'Havuz kapalı değil miydi?', time: 'Cmt 23.24' },
      { id: 'l3', from: 'Nermin Hanım, 7 numara', text: 'Bize kapalı. Dün gece çıkarken kilitlemeyi unuttu. Anahtar kapının üstünde, ucunda bonesi asılı.', time: '08.15' },
      { id: 'l4', from: 'Nermin Hanım, 7 numara', text: 'Kapı zilim ses de alıyor. 17.22’de büyük bir “cup”, sonra sizin sesiniz: “KUĞU!” Sileyim mi?', time: '17.55' },
      { id: 'l5', from: 'ben', text: 'Çok iyi olur Nermin Hanım.', time: '17.56' },
    ],
  },
  {
    id: 'numara',
    name: 'Kayıtsız numara',
    sub: 'son görülme 18.06',
    color: '#3B4550',
    messages: [
      { id: 'k1', from: 'Kayıtsız numara', text: 'Selam, ben çekici Bayram. Numaranı Müzeyyen abla verdi. “Damat soru sormaz” dedi.', time: '17.04' },
      { id: 'k2', from: 'Kayıtsız numara', text: 'Beyaz arabayı saat 17.00’de garajdan çalacaktım. Garaj boş. Benden önce çalmışlar.', time: '17.05' },
      { id: 'k3', from: 'ben', text: 'Yanlış numara.', time: '17.06' },
      { id: 'k4', from: 'Kayıtsız numara', text: 'Olabilir. Ama kapora yanar, ablaya söyle.', time: '17.07' },
      { id: 'k5', from: 'Kayıtsız numara', text: 'Müzeyyen abla aradı, kaporayı geri istiyor. İsterseniz arabayı havuzdan çalayım. Sudan olunca 6.000.', time: '18.05' },
    ],
  },
  {
    id: 'sigorta',
    name: 'YASLAN SİGORTA',
    sub: 'işletme',
    color: '#7A6A52',
    messages: [
      { id: 's1', from: 'YASLAN SİGORTA', text: 'Sayın MÜZEYYEN TUNA, 41.000 km’deki aracınız 900.000 TL bedelle sigortalandı. Arkanıza yaslanın.', time: '12 Eyl' },
      { id: 's2', from: 'YASLAN SİGORTA', text: 'Sayın MÜZEYYEN TUNA, çalıntı ihbarınız saat 14.05’te alındı. Geçmiş olsun. Arkanıza yaslanın.', time: '14.05' },
      { id: 's3', from: 'YASLAN SİGORTA', text: 'Araç takip: 16.12 garajdan çıkış. 17.22 varış: havuz, derinlik 1,60 m. Yolculuğunuzu puanlayın.', time: '17.22' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_direksiyon', title: 'Direksiyonda', detail: 'Bugün 16.31. Altına “Kral yolda, Kuğu altında” yazmışsın.' },
  { id: 'p_kamera', title: 'Kapı zili kamerası', detail: 'Bugün 16.12. Nermin Hanım’ın zili çekmiş. Not düşmüş: “Ne güzel çıkmışsınız.”' },
  { id: 'p_havuz', title: 'Havuz', detail: 'Bugün 17.23. Kuğu burnunun üstünde. Dantel suda, bozulmamış.' },
  { id: 'p_dantel', title: 'Dantellerle veda', detail: 'Perşembe 09.05. İyi danteller kutuda. Kaputta ruj izi var.' },
  { id: 'p_fis', title: 'Servis fişi', detail: '3 Eylül. Şerif Usta’nın el yazısı: “214.000 km. Motor bitik.”' },
  { id: 'p_takoz', title: 'Torpidodaki kart', detail: 'Perşembe. Kayınvalidenin el yazısı: “El freni tutmuyor. Takozsuz bırakma.”' },
];

const notes: Note[] = [
  { id: 'n_bahane', title: 'Kayınvalideye ne derim', body: '1. Araba kendi gitti\n2. Cenk aldı\n3. Sanat\n4. Kuğular zaten yüzer' },
  { id: 'n_plan', title: 'Kuğu’yu kurutma planı', body: 'Telefon bir avuç pirinçle kuruyor.\nKuğu’ya 900 kilo lazım.\nMarkette 40 kilo vardı.\nKalan 860 kiloyu yarın sorarım.' },
  { id: 'n_soru', title: 'Tutmayan saat', body: 'Çalındı ihbarı: 14.05\nBenim aldığım saat: 16.12\nDemek ki ben çalınmış arabayı çaldım.\nKime sorsam kendimi ele veririm.' },
  { id: 'n_kural', title: 'Kuğu’nun kuralları', body: 'Ayakkabıyla binilmez\nCam yarım açılır\nKorna yalnız düğünde çalınır\nTolga sürmez' },
  { id: 'n_tur', title: 'Bir turun özeti', body: 'Pastanenin önünden geçtim, kimse bakmadı\nBir daha geçtim, yavaş\nİki kişi el salladı\nDüğün vardı, korna çaldım' },
  { id: 'n_kapi', title: 'Site toplantısında sorulacaklar', body: '1. Havuz kapalıysa bakım parası niye\n2. Gece sesi cezası niye bize\n3. Gece on birde havuzda kim var\n4. Hiçbirini sorma, seni yönetime alırlar' },
];

const voices: Voice[] = [
  { id: 'v_cenk', from: 'Kayınço Cenk', length: '0.13', text: '“Enişte dün gece Kuğu’yla çıktım. El freni tutmadı, araba tek başına iki sokak gezdi. Çiçekçinin önünde buldum. Anneme söyleme.”' },
  { id: 'v_guvenlik', from: 'Güvenlik Dursun', length: '0.10', text: '“Tolga Bey, 16.12’de beyaz arabayla çıktınız, bana el salladınız. İlk kez el salladınız. Deftere yazdım.”' },
  { id: 'v_elif', from: 'Elif', length: '0.09', text: '“Annemi aldım, geliyoruz. Arabayı hiç sormuyor Tolga. Seni soruyor.”' },
  { id: 'v_orhan', from: 'Orhan Bey, yönetici', length: '0.12', text: '“Tolga Bey, yönetici sıfatıyla arıyorum. Dün gece havuzda beni gören olduysa görmemiş olsun. Aidatınıza da bir bakarız.”' },
];

const bank: BankRow[] = [
  { id: 'b1', date: '20 Eyl', title: 'KEYİF MARKET', note: 'Pirinç, 40 kilo', amount: '−2.400' },
  { id: 'b2', date: '20 Eyl', title: 'ÇAMLIK BENZİN', note: 'Saat 16.40, tam depo', amount: '−2.000' },
  { id: 'b3', date: '18 Eyl', title: 'BAYRAM ÇEKİCİ', note: 'Açıklama: çiçek parası', amount: '−3.000' },
  { id: 'b4', date: '17 Eyl', title: 'ŞİFA KAPLICA OTELİ', note: 'M. Tuna, üç gece, çamur banyosu dahil', amount: '−9.000' },
  { id: 'b7', date: '16 Eyl', title: 'Mavi Vadi Ceza', note: 'Gece havuz sesi. Yapan bulunamadı, 62 eve bölündü', amount: '−150' },
  { id: 'b5', date: '15 Eyl', title: 'Mavi Vadi Aidat', note: 'Havuz bakımı dahil', amount: '−2.750' },
  { id: 'b6', date: '14 Eyl', title: 'Dantel Dünyası', note: 'İade: kayınvalide hediyesi', amount: '+350' },
];

const live: Live[] = [
  {
    id: 'new_dursun', thread: 'grup', from: 'Güvenlik Dursun',
    text: 'Polise ziyaretçi kartı yazıyorum. Ziyaret sebebine ne koyayım?',
    answers: [
      { id: 'new_dursun_a', text: '“Havuz” yaz Dursun Bey.', reads: [
        { question: 'havuz', option: 'kendi', delta: -6, reply: 'Kartımda “Sebep: havuz” yazıyor. Siz yazdırmışsınız. Saklayacak olan “diğer” derdi.', good: true },
        { question: 'nerede', option: 'evde', delta: 9, reply: 'Evden çıkmadınız ama Dursun’a “Havuz” yazdırmışsınız. Pencereniz çok şey görüyor.' },
      ] },
      { id: 'new_dursun_b', text: '“Orhan Bey’i ziyaret” yaz.', reads: [
        { question: 'son', option: 'orhan', delta: 10, reply: 'Kartımda “Orhan Bey’i ziyaret” yazıyor. Beni daha kapıdayken ona göndermişsiniz.' },
      ] },
    ],
  },
  {
    id: 'new_muzeyyen', thread: 'kayinvalide', from: 'Müzeyyen Hanım',
    text: 'Kuğu’nun radyosu hangi kanalda kalmış? Sebebini sorma.',
    answers: [
      { id: 'new_muzeyyen_a', text: 'Sizin kanalda. Hiç ellemedim.', reads: [
        { question: 'nerede', option: 'evde', delta: 16, reply: 'Garaja girmeyen adam radyonun kanalını biliyor. Kayınvalideniz soruyu iyi seçmiş.' },
        { question: 'nerede', option: 'market', delta: 12, reply: 'Yürüyerek gitmişsiniz ama arabanın kanalını biliyorsunuz. Yolda ne dinlediniz?' },
        { question: 'nerede', option: 'garaj', delta: -9, reply: 'Baktım diyorsunuz, radyoyu da görmüşsünüz. Ellememişsiniz. Buraya kadar tutuyor.', good: true },
      ] },
      { id: 'new_muzeyyen_b', text: 'Nereden bileyim? Garaja girmedim.', reads: [
        { question: 'nerede', option: 'evde', delta: -5, reply: 'Kayınvalidenize de aynısını yazmışsınız. Tuzak soruydu. Düşmemişsiniz.', good: true },
        { question: 'nerede', option: 'garaj', delta: 14, reply: 'Kayınvalidenize “Garaja girmedim” yazmışsınız. Hanginize inanayım, size mi, size mi?' },
      ] },
    ],
  },
  {
    id: 'new_cenk', thread: 'cenk', from: 'Kayınço Cenk',
    text: 'Ablam aradı, “Ne dedi?” dedi. Ben ne demiş oldum?',
    answers: [
      { id: 'new_cenk_a', text: '“Arabayı ben aldım” dedin.', reads: [
        { question: 'havuz', option: 'cenk', delta: 20, reply: 'Cenk ne dediğini size sormuş, siz de söylemişsiniz. Tanık değil bu, papağan.' },
        { question: 'cenk', option: 'sat', delta: 18, reply: 'Ne dediğini ona siz yazmışsınız. Onu korumuyorsunuz, ona rol veriyorsunuz.' },
      ] },
      { id: 'new_cenk_b', text: 'Hiçbir şey. Ben hallederim.', reads: [
        { question: 'cenk', option: 'sat', delta: -12, reply: '“Ben hallederim” yazmışsınız. Koruduğunuz doğru. İyi korumuyorsunuz ama koruyorsunuz.', good: true },
        { question: 'elif', option: 'hersey', delta: 10, reply: 'Kardeşine “Hiçbir şey” dedirtmişsiniz. Her şeyi bilen kadına fazla kısa bir cevap.' },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  cenk: { sent: 'Polis sorarsa Kuğu’yu sen aldın. Annen sana kızmaz.', replyFrom: 'Kayınço Cenk', reply: 'Doğru, kızmaz. Tamam. Ama şehir dışından nasıl aldım, onu sen düşün.' },
  grup: { sent: 'Komşular, havuzdaki bir sanat eseridir. Adı “Kuğu”. Lütfen dokunmayalım.', replyFrom: 'Nermin Hanım, 7 numara', reply: 'Ben hissetmiştim. O sileceklerin yalnızlığı beni çok etkiledi.' },
  usta: { sent: 'Usta, polis ararsa kilometre işini olduğu gibi anlat.', replyFrom: 'Şerif Usta', reply: 'Anlatırım abi. 214.000 yazan fişin aslı duvarda, çerçeveli.' },
  kayinvalide: { sent: 'Anneciğim, polis sorarsa el freni zaten bozuktu deyin.', replyFrom: 'Müzeyyen Hanım', reply: 'BOZUKTU. SEN NEREDEN BİLİYORSUN TOLGA' },
};

/** What the officer reads out when a kept item gives the player away. */
const evidence: CaseFile['evidence'] = {
  g1: { where: 'Site grubu', text: '“Havuz sezonu bitti. Kapısını bizzat kilitledim.” Orhan Bey' },
  g8: { where: 'Site grubu', text: '“Kırılan bir şey yok. Kapı ardına kadar açık.” Nermin Hanım' },
  l1: { where: 'Nermin Hanım', text: '“Orhan Bey yine havuzda. Her gece on birde giriyor.”' },
  l3: { where: 'Nermin Hanım', text: '“Anahtar kapının üstünde, ucunda bonesi asılı.”' },
  l4: { where: 'Nermin Hanım', text: '“Büyük bir ‘cup’, sonra sizin sesiniz: ‘KUĞU!’”' },
  l5: { where: 'Nermin Hanım’a mesajın', text: '“Çok iyi olur Nermin Hanım.”' },
  g4: { where: 'Site grubuna mesajın', text: '“Ben de şimdi gördüm. Kimin acaba?”' },
  m1: { where: 'Müzeyyen Hanım', text: '“Anahtarı mavi vazoda. Dokunma diye yazıyorum.”' },
  m3: { where: 'Müzeyyen Hanım', text: '“İyi dantelleri eve aldım. Sebebini sorma.”' },
  m4: { where: 'Müzeyyen Hanım', text: '“Bayram diye birine 3.000 lira gönder. Çiçek parası.”' },
  m5: { where: 'Müzeyyen Hanım', text: '“Bugün akşama kadar garaja girme. Sebebini sorma.”' },
  m7: { where: 'Müzeyyen Hanım', text: '“Bagajda bir emanetim var. Kimse açmasın.”' },
  c1: { where: 'Kayınço Cenk', text: '“Anahtarı vazoda. Ben her gece alıyorum.”' },
  c2: { where: 'Cenk’e mesajın', text: '“Kuğu’yu aldım. Bir tur atıp yerine koyacağım.”' },
  c4: { where: 'Kayınço Cenk', text: '“Dünden beri. Sorarlarsa önceki günden beri.”' },
  c3: { where: 'Kayınço Cenk', text: '“Benzin al, ben depoyu boş bıraktım.”' },
  c5: { where: 'Kayınço Cenk', text: '“Şehir dışındayım ama havuz buradan çok kötü görünüyor.”' },
  u2: { where: 'Şerif Usta', text: '“214.000 kilometreyi 41.000 yapalım dedi.”' },
  u3: { where: 'Şerif Usta’ya mesajın', text: '“Usta ben bunu duymamış olayım.”' },
  u4: { where: 'Şerif Usta’ya mesajın', text: '“Havuza düşen araba kuruyunca çalışır mı? Bir arkadaş soruyor.”' },
  k1: { where: 'Kayıtsız numara', text: '“Numaranı Müzeyyen abla verdi. ‘Damat soru sormaz’ dedi.”' },
  k2: { where: 'Kayıtsız numara', text: '“Saat 17.00’de garajdan çalacaktım. Garaj boş.”' },
  k3: { where: 'Kayıtsız numaraya mesajın', text: '“Yanlış numara.”' },
  k5: { where: 'Kayıtsız numara', text: '“Müzeyyen abla aradı, kaporayı geri istiyor.”' },
  s1: { where: 'YASLAN SİGORTA', text: '“41.000 km’deki aracınız 900.000 TL bedelle sigortalandı.”' },
  s2: { where: 'YASLAN SİGORTA', text: '“Çalıntı ihbarınız saat 14.05’te alındı.”' },
  s3: { where: 'YASLAN SİGORTA', text: '“16.12 garajdan çıkış. 17.22 varış: havuz.”' },
  p_direksiyon: { where: 'Fotoğraflar', text: 'Bugün 16.31. “Kral yolda, Kuğu altında”' },
  p_kamera: { where: 'Fotoğraflar', text: 'Kapı zili kamerası, 16.12. Direksiyonda sen' },
  p_havuz: { where: 'Fotoğraflar', text: 'Havuz, 17.23. Kuğu burnunun üstünde' },
  p_dantel: { where: 'Fotoğraflar', text: 'Perşembe. İyi danteller kutuda, kaputta ruj izi' },
  p_fis: { where: 'Servis fişi', text: '“214.000 km. Motor bitik.”' },
  p_takoz: { where: 'Müzeyyen Hanım’ın el yazısı', text: '“El freni tutmuyor. Takozsuz bırakma.”' },
  n_bahane: { where: 'Notlar', text: '“Kayınvalideye ne derim: 1. Araba kendi gitti”' },
  n_plan: { where: 'Notlar', text: '“Kuğu’ya 900 kilo lazım. Markette 40 kilo vardı.”' },
  n_soru: { where: 'Notlar', text: '“Benim aldığım saat: 16.12”' },
  n_kural: { where: 'Notlar', text: '“Kuğu’nun kuralları: Tolga sürmez”' },
  n_tur: { where: 'Notlar', text: '“Düğün vardı, korna çaldım”' },
  n_kapi: { where: 'Notlar', text: '“Gece on birde havuzda kim var”' },
  v_cenk: { where: 'Cenk’in sesli mesajı', text: '“Araba tek başına iki sokak gezdi.”' },
  v_guvenlik: { where: 'Güvenlik Dursun’un sesli mesajı', text: '“16.12’de beyaz arabayla çıktınız, bana el salladınız.”' },
  v_elif: { where: 'Elif’in sesli mesajı', text: '“Arabayı hiç sormuyor. Seni soruyor.”' },
  v_orhan: { where: 'Orhan Bey’in sesli mesajı', text: '“Beni gören olduysa görmemiş olsun. Aidatınıza da bir bakarız.”' },
  bank_benzin: { where: 'Banka', text: 'ÇAMLIK BENZİN, bugün 16.40. Tam depo' },
  bank_pirinc: { where: 'Banka', text: 'KEYİF MARKET, bugün. Pirinç, 40 kilo' },
  bank_cekici: { where: 'Banka', text: 'Alıcı: BAYRAM ÇEKİCİ. Açıklama: çiçek parası' },
  bank_ceza: { where: 'Banka', text: 'Mavi Vadi Ceza. Gece havuz sesi, yapan bulunamadı' },
  bank_iade: { where: 'Banka', text: 'Dantel Dünyası, iade. Kayınvalide hediyesi' },
  fav_cenk: { where: 'Cenk’e mesajın, az önce', text: '“Polis sorarsa Kuğu’yu sen aldın.”' },
  fav_grup: { where: 'Site grubu, az önce', text: '“Havuzdaki bir sanat eseridir. Adı ‘Kuğu’.”' },
  fav_usta: { where: 'Şerif Usta’ya mesajın, az önce', text: '“Kilometre işini olduğu gibi anlat.”' },
  fav_kayinvalide: { where: 'Müzeyyen Hanım’a mesajın, az önce', text: '“Polis sorarsa el freni zaten bozuktu deyin.”' },
  new_dursun: { where: 'Site grubu, az önce', text: '“Polise ziyaretçi kartı yazıyorum. Ziyaret sebebine ne koyayım?”' },
  new_dursun_a: { where: 'Site grubu, az önce', text: '“‘Havuz’ yaz Dursun Bey.”' },
  new_dursun_b: { where: 'Site grubu, az önce', text: '“‘Orhan Bey’i ziyaret’ yaz.”' },
  new_muzeyyen: { where: 'Müzeyyen Hanım, az önce', text: '“Kuğu’nun radyosu hangi kanalda kalmış? Sebebini sorma.”' },
  new_muzeyyen_a: { where: 'Müzeyyen Hanım’a mesajın, az önce', text: '“Sizin kanalda. Hiç ellemedim.”' },
  new_muzeyyen_b: { where: 'Müzeyyen Hanım’a mesajın, az önce', text: '“Nereden bileyim? Garaja girmedim.”' },
  new_cenk: { where: 'Kayınço Cenk, az önce', text: '“Ablam aradı, ‘Ne dedi?’ dedi. Ben ne demiş oldum?”' },
  new_cenk_a: { where: 'Cenk’e mesajın, az önce', text: '“‘Arabayı ben aldım’ dedin.”' },
  new_cenk_b: { where: 'Cenk’e mesajın, az önce', text: '“Hiçbir şey. Ben hallederim.”' },
};

/** Independent signs that the theft was arranged before the player touched the car. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'k2') || has(p, 'k5'), has(p, 's2'), flagged(t, 'exposed'), flagged(t, 'odometer'), p.favor === 'usta'].filter(Boolean).length;

/** Blaming the brother-in-law late counts as a second story if the first one was different. */
const steady = (t: Talk): boolean => {
  const stories = new Set(t.claims.filter((c) => c !== 'evde'));
  if (flagged(t, 'framed')) stories.add('cenk');
  return stories.size === 1;
};

const confess: Option = {
  id: 'itiraf',
  text: 'Ben aldım. Bir tur atacaktım, el freni tutmadı.',
  judge: (p) =>
    has(p, 'n_plan')
      ? { delta: -20, reply: '900 kilo pirinç hesaplamışsınız. Kaçacak adam pirinç hesaplamaz.', evidence: 'n_plan', good: true, confess: true }
      : { delta: 0, reply: 'Altı kasis geçtim, ilk kez biri doğruyu söylüyor.', confess: true },
};

const questions: Question[] = [
  {
    id: 'telefon',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 26)
        return { text: 'Sitenize saatte 10 kilometreyle girdim, düşünecek vaktim oldu. Telefonunuz bomboş. Bu akşam {n} şey silmişsiniz. Neden?', n, delta: 42 };
      if (['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'].some((id) => !has(p, id)))
        return { text: 'Boynumdaki ziyaretçi kartına bakmayın, çıkarmak yasakmış. Site grubundan mesaj silmişsiniz. Aynı mesajlar altmış bir evde daha duruyor. Ne sildiniz?', delta: 18 };
      if (n > 0) return { text: 'Boynumdaki ziyaretçi kartına bakmayın, çıkarmak yasakmış. “Son silinenler: {n} öğe.” Hepsi bu akşam. Ne sildiniz?', n };
      return { text: 'Boynumdaki ziyaretçi kartına bakmayın, çıkarmak yasakmış. Telefondan hiçbir şey silmemişsiniz. Cesaret mi, dalgınlık mı?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'cesaret', text: 'Cesaret. Saklayacak bir şeyim yok.', judge: () => ({ delta: -5, reply: 'Göreceğiz. Terliğiniz su yapıyor.' }) },
            { id: 'dalgin', text: 'Dalgınlık. Aklım havuzda kaldı.', judge: () => ({ delta: 3, reply: 'Orada kalan yalnız aklınız değil.' }) },
          ]
        : [
            {
              id: 'yavas',
              text: 'Telefon yavaşlamıştı, temizlik yaptım.',
              judge: () =>
                p.deleted.length >= 8
                  ? { delta: 10, reply: 'Bu temizlik değil, taşınma.' }
                  : { delta: 0, reply: 'Olur. Ben de pazarları temizlik yaparım.' },
            },
            {
              id: 'yok',
              text: 'Hiçbir şey silmedim.',
              judge: () =>
                has(p, 'l5') && !has(p, 'l4')
                  ? { delta: 24, reply: 'Komşunuza “Çok iyi olur” yazmışsınız. İyi olan neyse, bir üstünden silinmiş.', evidence: 'l5' }
                  : { delta: 18, reply: 'Ekranda sayı yazıyor Tolga Bey.' },
            },
            {
              id: 'kontrol',
              text: 'Kayınvalidem telefonuma bakar. Ondan sildim.',
              judge: () =>
                has(p, 'm1') && has(p, 'm2')
                  ? { delta: -5, reply: 'Yazışmanızı okudum. “Dokunma diye yazıyorum.” Ben de silerdim.', good: true }
                  : { delta: 12, reply: 'Onunla yazışmanızı da silmişsiniz. Baksa neyi görmeyecekti?' },
            },
          ],
  },
  {
    id: 'nerede',
    ask: () => ({ text: 'Bugün saat dörtle beş buçuk arasında neredeydiniz?' }),
    options: (p) => [
      {
        id: 'evde',
        text: 'Evdeydim. Garaja hiç girmedim.',
        judge: () => {
          const claim = 'evde';
          if (has(p, 'p_direksiyon')) return { delta: 28, reply: 'Eviniz saatte kaç yapıyor?', evidence: 'p_direksiyon', claim };
          if (has(p, 'v_guvenlik')) return { delta: 26, reply: 'Dursun’la kapıda dört dakika konuştum. Üç dakikası o el sallamaydı.', evidence: 'v_guvenlik', claim };
          if (has(p, 'p_kamera')) return { delta: 26, reply: 'Karşı komşunun zili sizi garajdan çıkarken çekmiş. Ev arkada, siz direksiyondasınız.', evidence: 'p_kamera', claim };
          if (has(p, 'n_tur')) return { delta: 24, reply: 'Evdeyken pastanenin önünden iki kez geçmişsiniz. İkincisi yavaş.', evidence: 'n_tur', claim };
          if (has(p, 'n_soru')) return { delta: 24, reply: 'Saati not almışsınız. Düzenli insanlarla işim kolay oluyor.', evidence: 'n_soru', claim };
          if (has(p, 'bank')) return { delta: 18, reply: 'Evde benzin mi aldınız?', evidence: 'bank_benzin', claim };
          if (has(p, 'g4')) return { delta: -3, reply: 'Gruba da “şimdi gördüm” yazmışsınız. Peki.', evidence: 'g4', good: true, claim };
          return { delta: 6, reply: 'Evde, tek başınıza. Yazdım. Altını da çizdim.', claim };
        },
      },
      {
        id: 'market',
        text: 'Markete gittim. Yürüyerek.',
        judge: () =>
          has(p, 'bank')
            ? { delta: 20, reply: 'Kırk kilo pirinci yürüyerek mi getirdiniz?', evidence: 'bank_pirinc' }
            : { delta: 5, reply: 'Mutfakta kırk kilo pirinç gördüm. Pilavı seviyorsunuz.' },
      },
      {
        id: 'garaj',
        text: 'Garaja bir baktım. Kayınvalidem girme deyince merak ettim.',
        judge: () =>
          has(p, 'm5')
            ? { delta: -8, reply: '“Garaja girme.” Hem de yalnız bugün. Ben de merak ederdim.', evidence: 'm5', good: true }
            : { delta: 9, reply: 'Girme dediğini nereden bileceğim? Mesaj yok.' },
      },
      confess,
    ],
  },
  {
    id: 'havuz',
    ask: (p) =>
      has(p, 's3')
        ? { text: 'Havuzda beyaz bir araba var, silecekleri çalışıyor. Sigorta da yolculuğu puanlamanızı istemiş. Oraya nasıl girdi?', evidence: 's3', delta: 10 }
        : has(p, 'p_havuz')
          ? { text: 'Havuzda beyaz bir araba var. Komşular 17.24’te görmüş, siz 17.23’te fotoğrafını çekmişsiniz. Oraya nasıl girdi?', evidence: 'p_havuz', delta: 8 }
          : { text: 'Havuzda beyaz bir araba var. Silecekleri hâlâ çalışıyor. Oraya nasıl girdi?' },
    options: (p) => [
      {
        id: 'kendi',
        text: 'El freni boşalmış. Garajdan kendi kendine inmiş.',
        judge: () => {
          const claim = 'kendi';
          if (has(p, 'fav_kayinvalide')) return { delta: 28, reply: 'Kayınvalidenize ne diyeceğini siz yazmışsınız. “Anneciğim” diye başlıyor.', evidence: 'fav_kayinvalide', claim };
          if (has(p, 'n_bahane')) return { delta: 26, reply: 'Bir numaralı bahane. Dört numarayı da merak ettim.', evidence: 'n_bahane', claim };
          if (has(p, 'n_tur')) return { delta: 24, reply: 'Kendi kendine giden araba bir de düğün önünde korna mı çalmış?', evidence: 'n_tur', claim };
          if (has(p, 'p_kamera')) return { delta: 24, reply: 'Garajdan çıkarken direksiyonda siz varsınız. Komşunuz pozu beğenmiş.', evidence: 'p_kamera', claim };
          if (has(p, 's3')) return { delta: 22, reply: 'Garajla havuz arası elli metre. Kendi kendine yetmiş dakika mı sürmüş?', evidence: 's3', claim };
          if (has(p, 'k2')) return { delta: 16, reply: 'Saat 17.05’te garaj boşmuş. Araba havuza girmeden önce biraz gezmiş mi?', evidence: 'k2', claim };
          if (p.favor === 'kayinvalide') return { delta: -14, reply: 'Kayınvalideniz beni aradı. “BOZUKTU” dedi, kapattı. Bu kadar emin tanık az bulunur.', good: true, claim };
          if (has(p, 'p_takoz')) return { delta: -8, reply: 'Torpidodaki kartın fotoğrafı. Sahibinin el yazısı. Tutuyor.', evidence: 'p_takoz', good: true, claim };
          return { delta: 9, reply: 'Garaj kapısını da kendi mi açmış? Neyse, not aldım.', claim };
        },
      },
      {
        id: 'cenk',
        text: 'Kayınbiraderim Cenk almıştı. Arada alır.',
        judge: () => {
          const claim = 'cenk';
          if (has(p, 'fav_cenk')) return { delta: 28, reply: 'Bunu Cenk’e az önce siz söylemişsiniz. “Annen sana kızmaz” da yazmışsınız.', evidence: 'fav_cenk', claim };
          if (has(p, 'p_kamera')) return { delta: 24, reply: 'Kapı zili sizi çekmiş. Çok da net çekmiş.', evidence: 'p_kamera', claim };
          if (has(p, 'l4')) return { delta: 22, reply: 'Yedi numaranın kaydında araba düşerken biri “KUĞU!” diye bağırıyor. Cenk’in sesi değil, sizinki.', evidence: 'l4', claim };
          if (p.favor === 'cenk') return { delta: -14, reply: 'Cenk’i aradım. “Ben aldım, şehir dışındayım” dedi. İkisini aynı cümlede söyledi ama peki.', good: true, claim };
          if (has(p, 'c1')) return { delta: -6, reply: '“Ben her gece alıyorum.” Kendi yazmış.', evidence: 'c1', good: true, claim };
          return { delta: 14, reply: 'Cenk’i aradım. “Hangi araba?” dedi, sonra “Hangi havuz?” Havuzu ben söylememiştim. Yine de yetmez.', claim };
        },
      },
      {
        id: 'eser',
        text: 'O bir sanat eseri. Adı “Kuğu”.',
        judge: () => {
          const claim = 'eser';
          if (has(p, 'p_direksiyon')) return { delta: 22, reply: 'Eserin içinden fotoğraf çekmişsiniz. Altındaki yazı da eserin açıklaması mı?', evidence: 'p_direksiyon', claim };
          if (has(p, 'fav_grup')) return { delta: 24, reply: 'Komşulara bunu az önce siz duyurmuşsunuz. Sergi, polis yoldayken mi açılır?', evidence: 'fav_grup', claim };
          if (has(p, 'l4')) return { delta: 16, reply: 'Düşerken “KUĞU!” diye bağırmışsınız. Açılış konuşması bu muydu?', evidence: 'l4', claim };
          if (p.favor === 'grup') return { delta: -16, reply: 'Havuz başında dokuz kişi var. Biri ağlıyordu, onu soracaktım.', good: true, claim };
          if (has(p, 'p_havuz')) return { delta: -8, reply: 'Dantel tam ortada duruyor. Rastgele değil, haklısınız.', evidence: 'p_havuz', good: true, claim };
          return { delta: 12, reply: 'Eserin plakası var Tolga Bey.', claim };
        },
      },
    ],
  },
  {
    id: 'iz',
    ask: () => ({ text: 'Havuzdan kapınıza kadar ıslak ayak izi var. Paçanızdan da su damlıyor. Bu nedir?' }),
    options: (p, t) => [
      {
        id: 'bahce',
        text: 'Bahçeyi suladım.',
        judge: () =>
          has(p, 'u4')
            ? { delta: 20, reply: 'Sularken aklınıza bu mu takıldı?', evidence: 'u4' }
            : { delta: -3, reply: 'Bizim hortum da deliktir. Olur.', good: true },
      },
      {
        id: 'dantel',
        text: 'Danteli kurtarmaya girdim. Kayınvalidem çok sever.',
        judge: () => {
          if (claimed(t, 'eser')) return { delta: 10, reply: 'Kendi eserinizden parça mı çalıyordunuz?' };
          if (has(p, 'p_dantel')) return { delta: -12, reply: 'İyi danteller perşembeden beri kutudaymış. Boşuna ıslanmışsınız. Tuhaf, kadın arabayla vedalaşmış.', evidence: 'p_dantel', good: true };
          if (has(p, 'm3')) return { delta: -7, reply: 'Yüzen dantel eskisiymiş. Size söylemiş, yine de girmişsiniz. Dokunaklı.', evidence: 'm3', good: true };
          return { delta: 5, reply: 'Dantel hâlâ havuzda Tolga Bey.' };
        },
      },
      {
        id: 'yagmur',
        text: 'Yağmura yakalandım.',
        judge: () => ({ delta: 12, reply: 'Yağmur yalnız dizinize kadar mı yağdı?' }),
      },
      {
        id: 'degil',
        text: 'O izler benim değil.',
        judge: () =>
          has(p, 'l4')
            ? { delta: 14, reply: 'Komşunun kaydında “cup” var, sonra sizin sesiniz, sonra bir “cup” daha. İkincisi sizsiniz.', evidence: 'l4' }
            : { delta: 9, reply: 'İzler sizin terliğinizde bitiyor. Terliğin içinde de siz varsınız.' },
      },
    ],
  },
  {
    id: 'depo',
    ask: () => ({ text: 'Arabanın deposu ağzına kadar dolu. Yirmi yıldır hırsız kovalarım, depoyu dolduranını görmedim. Kim doldurdu?' }),
    options: (p, t) => [
      {
        id: 'dolu',
        text: 'Kayınvalidem depoyu hep dolu tutar.',
        judge: () => {
          if (has(p, 'c3')) return { delta: 12, reply: 'Oğlu “Depoyu boş bıraktım” yazmış. Bir aile, bir depo, iki cevap.', evidence: 'c3' };
          if (has(p, 'bank')) return { delta: 16, reply: 'Bugün 16.40’ta dolmuş. Kayınvalideniz çamur banyosundaymış, kart da sizin.', evidence: 'bank_benzin' };
          return { delta: -4, reply: 'Dantelini bile kolalayan biri. İnandım.', good: true };
        },
      },
      {
        id: 'cuma',
        text: 'Cuma günü ben doldurdum. Jest olsun diye.',
        judge: () => {
          if (has(p, 'bank')) return { delta: 18, reply: 'Bankanız jesti bugün 16.40’ta yaptığınızı söylüyor.', evidence: 'bank_benzin' };
          if (has(p, 'n_kural')) return { delta: 9, reply: '“Tolga sürmez” diye kural var. Benzinciye iterek mi götürdünüz?', evidence: 'n_kural' };
          return { delta: 3, reply: 'Kayınvalideye habersiz jest. Bunu ayrıca araştıracağım.' };
        },
      },
      {
        id: 'cenk',
        text: 'Cenk doldurmuştur.',
        judge: () => {
          if (has(p, 'c3')) return { delta: 10, reply: '“Boş bıraktım” yazmış. Doldursa gruba duyururdu.', evidence: 'c3' };
          if (claimed(t, 'cenk')) return { delta: -6, reply: 'Hem alıyor hem dolduruyor. Böyle hırsıza kapıyı ben açarım.', good: true };
          return { delta: 6, reply: 'Cenk’e sordum. Benzinin parayla olduğunu bilmiyordu.' };
        },
      },
    ],
  },
  {
    id: 'cenk',
    ask: (p) => {
      if (has(p, 'c2')) return { text: 'Cenk’e yazdığınız şu cümleyi bana yüksek sesle okur musunuz?', evidence: 'c2', delta: 48 };
      if (!has(p, 'c4')) return { text: 'Cenk’le konuşmanızın sonu yok. Cenk bu işin neresinde?', delta: 4 };
      return { text: 'Cenk’e kimse bir şey sormadan nerede olduğunu yazmış. Üstelik iki ayrı tarih vermiş. Neden?', evidence: 'c4', delta: 6 };
    },
    options: (p, t) => [
      {
        id: 'huy',
        text: 'Cenk hep şehir dışındadır.',
        judge: () => {
          if (has(p, 'c2')) return { delta: 8, reply: 'Cenk’i değil, sizi sordum. “Aldım” yazan sizsiniz.' };
          if (has(p, 'c5')) return { delta: 7, reply: 'Şehir dışından bizim havuzu görüyormuş. Gözleri çok iyi.', evidence: 'c5' };
          return { delta: 0, reply: 'Benim kardeşim de öyledir. Taşınma günleri hep şehir dışında.' };
        },
      },
      {
        id: 'sat',
        text: 'Arabayı alan Cenk. Ben onu koruyordum.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'bank')) return { delta: 18, reply: 'Korurken benzinini de siz mi aldınız?', evidence: 'bank_benzin', flag };
          if (has(p, 'p_direksiyon')) return { delta: 18, reply: 'Direksiyondaki fotoğrafta onu çok iyi korumuşsunuz. Hiç görünmüyor.', evidence: 'p_direksiyon', flag };
          if (has(p, 'v_cenk')) return { delta: -18, reply: 'Dün gece de almış, arabayı bir çiçekçinin önünde bulmuş. Alışkanlık bu.', evidence: 'v_cenk', good: true, flag };
          if (has(p, 'c1')) return { delta: -12, reply: '“Ben her gece alıyorum.” Bunu yazan adam gündüz de alır.', evidence: 'c1', good: true, flag };
          if (has(p, 'c5')) return { delta: -10, reply: '“Havuz buradan çok kötü görünüyor.” Şehir dışı dediği, havuzun öbür yanı.', evidence: 'c5', good: true, flag };
          if (claimed(t, 'eser')) return { delta: 16, reply: 'Az önce eserdi. Eseri de mi Cenk yaptı?', flag };
          return { delta: -8, reply: 'Adresini yazın. Şehir dışındakini değil, gerçeğini.', flag };
        },
      },
      {
        id: 'vazo',
        text: 'Anahtar mavi vazoda durur. Bunu herkes bilir.',
        judge: () =>
          has(p, 'm1')
            ? { delta: -5, reply: 'Önce yerini yazmış, sonra dokunma demiş. İnsan böyle davet eder.', evidence: 'm1', good: true }
            : has(p, 'n_kural')
              ? { delta: 8, reply: 'Kurallarını da biliyorsunuz. Son maddede adınız geçiyor.', evidence: 'n_kural' }
              : { delta: 6, reply: 'Vazoya baktım. İçi boş, dışı ıslak.' },
      },
    ],
  },
  {
    id: 'bagaj',
    when: (p) => has(p, 'm7') || has(p, 'u2') || has(p, 'p_fis'),
    ask: (p) =>
      has(p, 'm7')
        ? { text: 'Kayınvalideniz “Kimse açmasın” yazmış, biz de ilk iş bagajı açtık. İçinden dantele sarılı bir kilometre saati çıktı. 214.000 gösteriyor. Bu ne?', evidence: 'm7' }
        : { text: 'Telefonunuzda 214.000 kilometre lafı geçiyor, ben de bagaja baktım. Dantele sarılı bir kilometre saati çıktı. Bu ne?', evidence: has(p, 'u2') ? 'u2' : 'p_fis' },
    options: (p) => [
      {
        id: 'yedek',
        text: 'Yedek. Her arabada bulunur.',
        judge: () =>
          has(p, 's1')
            ? { delta: 13, reply: 'Sigorta takılı olana inanmış, 41.000 yazmış. Doğruyu söyleyen bagajda duruyormuş.', evidence: 's1' }
            : { delta: 9, reply: 'Yedeği, arabadan 173.000 kilometre fazla yol yapmış.' },
      },
      {
        id: 'acmadim',
        text: 'Bagajı hiç açmadım.',
        judge: () =>
          has(p, 'm7')
            ? { delta: -5, reply: '“Kimse açmasın” demiş, açmamışsınız. Demek söz dinlediğiniz de oluyor.', evidence: 'm7', good: true }
            : { delta: 5, reply: 'Hangi bagaj diye sormadınız. Not aldım.' },
      },
      {
        id: 'usta',
        text: 'Şerif Usta’ya sorun. Kim ne istemiş, o bilir.',
        judge: () => {
          const flag = 'odometer';
          if (has(p, 'u3')) return { delta: 12, reply: 'Usta size zaten anlatmış. “Ben bunu duymamış olayım” yazmışsınız. Duymuşsunuz.', evidence: 'u3' };
          if (has(p, 'u2')) return { delta: -9, reply: '“214.000 kilometreyi 41.000 yapalım dedi.” Bunu diyen de sizin kayınvalideniz.', evidence: 'u2', good: true, flag };
          if (has(p, 'p_fis')) return { delta: -7, reply: 'Fişte de 214.000 yazıyor. Demek bagajdaki doğru söylüyor, öndeki yalan.', evidence: 'p_fis', good: true, flag };
          return { delta: 9, reply: 'Sordum. Çocuklarım var, dedi.' };
        },
      },
    ],
  },
  {
    id: 'cekici',
    when: (p) => has(p, 'bank_cekici') || has(p, 'm4') || has(p, 'k1'),
    ask: (p) => {
      if (has(p, 'bank_cekici')) return { text: 'Cuma günü bir çekiciye 3.000 lira göndermişsiniz. Araba o gün yürüyordu. Nedir bu?', evidence: 'bank_cekici', delta: 4 };
      if (has(p, 'm4')) return { text: 'Kayınvalideniz Bayram diye birine para gönderin demiş. Gönderdiniz mi? Bayram kim?', evidence: 'm4', delta: 4 };
      return { text: 'Bir çekici size yazmış. Numaranızı kayınvalideniz vermiş. Neden?', evidence: 'k1', delta: 4 };
    },
    options: (p) => [
      {
        id: 'cicek',
        text: 'Çiçek parası.',
        judge: () => {
          if (has(p, 'bank_cekici')) return { delta: 14, reply: 'Çiçekleri çekiciyle mi getiriyorlar?', evidence: 'bank_cekici' };
          if (has(p, 'm4') && !has(p, 'k1')) return { delta: -4, reply: 'O da öyle yazmış. Demek büyük bir buket.', evidence: 'm4', good: true };
          return { delta: 9, reply: 'Bu evde tek çiçek yok. Baktım.' };
        },
      },
      {
        id: 'emir',
        text: 'Kayınvalidem istedi. Sebebini sormadım.',
        judge: () => {
          const flag = 'order';
          if (has(p, 'm4')) return { delta: -8, reply: '“Sebebini sorma” diye yazmış. Ben sorarım, işim bu.', evidence: 'm4', good: true, flag };
          if (has(p, 'k1')) return { delta: -6, reply: '“Damat soru sormaz.” Sizi iyi tanıyor.', evidence: 'k1', good: true, flag };
          return { delta: 12, reply: 'Kayınvalideniz her şeyi yazıyor. Bunu yazmamış. Yoksa sildiniz mi?' };
        },
      },
      {
        id: 'borc',
        text: 'Borç verdim.',
        judge: () =>
          has(p, 'k3')
            ? { delta: 13, reply: 'Borç verdiğiniz adama “Yanlış numara” yazmışsınız. Alacağınızı böyle mi istiyorsunuz?', evidence: 'k3' }
            : { delta: 9, reply: 'Soyadını bilmediğiniz bir çekiciye. Rahat borç veriyorsunuz.' },
      },
    ],
  },
  {
    id: 'kim',
    when: (_, t) => flagged(t, 'order'),
    ask: (p) =>
      has(p, 'k2')
        ? { text: 'Şunu üç kez okudum. Bu hırsızın randevusu varmış. Randevuyu kim verdi?', evidence: 'k2' }
        : { text: 'Biri bu arabanın gideceğini önceden biliyormuş. Kim?' },
    options: (p, t) => [
      { id: 'bayram', text: 'Çekici Bayram.', judge: () => ({ delta: 10, reply: 'Bayram kendi kendine kapora vermez Tolga Bey.' }) },
      {
        id: 'muzeyyen',
        text: 'Kayınvalidem.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 's2') && has(p, 'k2')) return { delta: -14, reply: 'Hırsız 17.00’de gelecekmiş. Kayınvalideniz 14.05’te ihbar etmiş. Üç saat erken üzülmüş.', evidence: 's2', good: true, flag };
          if (has(p, 'p_fis') && has(p, 's1')) return { delta: -12, reply: 'Fişte 214.000, poliçede 41.000. Araba geri geri mi gitmiş?', evidence: 'p_fis', good: true, flag };
          if (has(p, 'k5')) return { delta: -10, reply: 'Kaporayı geri istemiş. İnsan ancak verdiği kaporayı geri ister.', evidence: 'k5', good: true, flag };
          if (flagged(t, 'odometer')) return { delta: -8, reply: 'Kilometreyi geri alan, arabayı da ortadan kaldırır. Olabilir.', good: true, flag };
          return { delta: 12, reply: 'Damatların yarısı bana bunu söylüyor. Gösterecek bir şeyiniz var mı?' };
        },
      },
      { id: 'sirket', text: 'Sigorta şirketi.', judge: () => ({ delta: 8, reply: 'Parayı ödeyecek olan onlar Tolga Bey.' }) },
    ],
  },
  {
    id: 'kapi',
    when: (p) => ['g7', 'l1', 'l3', 'n_kapi', 'v_orhan'].some((id) => has(p, id)),
    ask: () => ({ text: 'Site yöneticisi “Havuzun kapısı kilitliydi” diyor. Kilit sağlam, kapı sağlam, araba içeride. O kapıyı kim açtı?' }),
    options: (p) => [
      {
        id: 'acik',
        text: 'Ben açmadım. Zaten açıktı.',
        judge: () =>
          has(p, 'g8')
            ? { delta: -4, reply: 'Yedi numara da öyle yazmış. Yedi numara her şeyi yazıyor.', evidence: 'g8', good: true }
            : { delta: 7, reply: 'Bunu bilmek için kapıya kadar gitmek gerekir. Arabayla mı gittiniz?' },
      },
      {
        id: 'gece',
        text: 'Orhan Bey her gece on birde orada yüzüyor.',
        judge: () => {
          const flag = 'gate';
          if (has(p, 'v_orhan')) return { delta: -9, reply: '“Beni gören olduysa görmemiş olsun.” Yönetici sıfatıyla aramış, yüzücü sıfatıyla konuşmuş.', evidence: 'v_orhan', good: true, flag };
          if (has(p, 'l3')) return { delta: -8, reply: 'Kapıdaki boneyi ben de gördüm. Üstünde “YÖNETİM” yazıyor.', evidence: 'l3', good: true, flag };
          if (has(p, 'l1')) return { delta: -5, reply: 'Yedi numara yalnız size ve altı kişiye söylemiş. Artık ben de biliyorum.', evidence: 'l1', good: true, flag };
          if (has(p, 'bank')) return { delta: -5, reply: 'Gece sesinin cezasını altmış iki eve bölmüş. Kendine de yazmış. Dürüst adam.', evidence: 'bank_ceza', good: true, flag };
          if (has(p, 'n_kapi')) return { delta: 6, reply: 'Bunu toplantı notunuza soru diye yazmışsınız. Cevabı yok. Bende de yok.', evidence: 'n_kapi' };
          return { delta: 12, reply: 'Yöneticiye iftira, yönetmelikte dokuzuncu madde. Kapıda bana okuttular.' };
        },
      },
      {
        id: 'kilitli',
        text: 'Yönetici kilitli diyorsa kilitlidir.',
        judge: () =>
          has(p, 'v_orhan')
            ? { delta: 15, reply: 'Aidatınıza bakacakmış. Bu cümle ona kaç aidata geldi?', evidence: 'v_orhan' }
            : { delta: 4, reply: 'O zaman araba kilitli kapıdan geçti. Bunu yazarken kalemim durdu.' },
      },
    ],
  },
  {
    id: 'elif',
    when: (p) => has(p, 'v_elif'),
    ask: () => ({ text: 'Elif Hanım yoldan iki kez aradı. İkisinde de “Ne dedi?” diye sordu. Karınız ne biliyor?' }),
    options: (p, t) => [
      {
        id: 'hersey',
        text: 'Her şeyi. Aramızda sır olmaz.',
        judge: () =>
          has(p, 'bank')
            ? { delta: 10, reply: 'Annesinin hediyesini iade edip 350 lirayı cebinize koyduğunuzu da mı?', evidence: 'bank_iade' }
            : { delta: 5, reply: 'O zaman niye bana soruyor?' },
      },
      {
        id: 'hicbir',
        text: 'Hiçbir şey. Siz de söylemeyin.',
        judge: () => ({ delta: -4, reply: '“Arabayı hiç sormuyor. Seni soruyor.” Söylemem. Benim de kayınvalidem var.', evidence: 'v_elif', good: true }),
      },
      {
        id: 'annesi',
        text: 'Annesini tanır. Gerisini tahmin etmiştir.',
        judge: () =>
          flagged(t, 'order') || flagged(t, 'odometer')
            ? { delta: -6, reply: 'Ben de yarım saatte epey tanıdım. Tahmin edebiliyorum.', good: true }
            : { delta: 6, reply: 'Neyin gerisini? Siz bana daha başını anlatmadınız.' },
      },
    ],
  },
  {
    id: 'son',
    ask: () => ({ text: 'Son kez soruyorum. Kayınvalideniz ikinci kasiste, camdan sarkmış. Bu arabayı havuza kim soktu?' }),
    options: (p, t) => [
      {
        id: 'arkasinda',
        text: 'Anlattığım gibi. Sözümün arkasındayım.',
        judge: () =>
          steady(t)
            ? { delta: -6, reply: 'Baştan beri aynı şeyi söylediniz. Bunu kayınvalidenize de söyleyebilecek misiniz?', good: true }
            : { delta: 12, reply: 'Hangisinin arkasında? İki ayrı hikâye var, ikisi de su alıyor.' },
      },
      {
        id: 'orhan',
        text: 'Havuzun kapısı açıktı. Orhan Bey’e sorun.',
        judge: () => {
          if (!has(p, 'g1')) return { delta: 12, reply: 'Yönetici kilitledim diyor. Sizin elinizde aksi bir şey yok.' };
          if (flagged(t, 'gate')) return { delta: -14, reply: '“Bizzat kilitledim” yazmış. Anahtar kilidin üstünde, bone anahtarın ucunda. Arabayı sonra konuşuruz. Önce şu yüzme işine bakacağım.', evidence: 'g1', good: true, flag: 'swimmer' };
          return { delta: -9, reply: '“Bizzat kilitledim” yazmış. Anahtar hâlâ kilidin üstünde. Ona da soracağım.', evidence: 'g1', good: true };
        },
      },
      {
        id: 'erken',
        text: 'Kayınvalideme sorun. Bu araba çalınmadan önce ihbar edilmiş.',
        judge: () => {
          if (has(p, 'fav_usta')) return { delta: 20, reply: 'Ustaya ne anlatacağını az önce siz yazmışsınız. Tanığı hazırlayan genelde sanık olur.', evidence: 'fav_usta' };
          const n = proofs(p, t);
          const evidence = has(p, 's2') ? 's2' : has(p, 'k2') ? 'k2' : undefined;
          if (n >= 3) return { delta: -30, reply: 'Yan yana koyunca hepsi aynı yeri gösteriyor. İkinci kasisi. Ön koltuğu.', evidence, good: true, flag: 'turned' };
          if (n === 2) return { delta: -6, reply: 'İki şey aynı yeri gösteriyor ama yetmez. Yine de altını çizdim.', evidence, good: true };
          return { delta: 16, reply: 'Kayınvalideyi suçlayan ilk damat siz değilsiniz. Kanıt getireni henüz görmedim.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  yirttin: {
    title: 'Yırttın',
    body: 'Komiser Selma suçu el frenine yazdı. El freni ifade vermedi. Kayınvaliden anahtarı mavi vazodan aldı, yeşil vazoya koydu. Bilmediğini sanıyor.',
  },
  cenk: {
    title: 'Suç kayınçoya kaldı',
    body: 'Müzeyyen Hanım, Cenk’in yaptığını duyunca sustu. Sonra “Yavrum, üşüttün mü?” dedi. Şimdi ona yeni araba bakıyorlar. Havuzun masrafını sen ödüyorsun. Neden sen, kimse sormadı.',
  },
  eser: {
    title: 'Kuğu sanat oldu',
    body: 'Site kurulu eseri oy birliğiyle kabul etti. Havuzun başına levha kondu. Her pazar saat ikide ne anlatmak istediğini anlatıyorsun. Kayınvaliden en önde oturuyor.',
  },
  sigorta: {
    title: 'Hırsızdan erken ihbar',
    body: 'Müzeyyen Hanım arabadan inerken Komiser Selma kapısını tuttu. Çantasından yeni araba kataloğu çıktı, bir sayfanın köşesi kıvrıktı. Selma havuzu sormayı unuttu. Son kasiste durdu, sonra geri vitese taktı.',
  },
  yonetici: {
    title: 'Yeni yönetici sensin',
    body: 'Orhan Bey’in bonesi delil torbasına girdi. Kendine on bir gecelik ceza yazdı, sonra istifa etti. Site seni oy birliğiyle yönetici seçti. İlk işin havuzdaki arabaya yönetmelikte bir madde bulmak. Köpek maddesine yakın duruyor.',
  },
  aile: {
    title: 'Ailece ifade',
    body: 'Sen turu anlattın, kayınvaliden randevulu hırsızı. Karakolda aynı bankta oturdunuz. İlk kez ortak bir konunuz oldu. Cezanız havuzu birlikte temizlemek. Fırça onda, senin dokunman yasak.',
  },
  itiraf: {
    title: 'Doğruyu söyledin',
    body: 'Kuğu vinçle çıktı. Müzeyyen Hanım seni affetti, yazılı olarak, on bir maddeyle. Sigortadan hiç söz açmadı, sen de açmadın. Artık bisiklete biniyorsun. Bisikletin danteli var.',
  },
  karakol: {
    title: 'Karakola gidiyorsun',
    bad: true,
    body: 'Polis arabasıyla altı kasisi bir daha geçtin. İkincisinde karşıdan Elif’in arabası geldi, önde kayınvaliden. Hız sınırı 10 olunca yan yana geçmek uzun sürüyor. Kayınvaliden gözünü hiç kırpmadı.',
  },
};

export const araba: CaseFile = {
  id: 'araba',
  title: 'Kayınvalidenin Arabası',
  teaser: 'Yalnız bir tur atacaktın. Araba şimdi havuzda, kayınvaliden yolda.',
  price: '2,99 $',
  intro: [
    'Adın Tolga. Kayınvaliden kaplıcadayken gözü gibi baktığı arabasını, Kuğu’yu, bir tur için aldın. El freni tutmadı, Kuğu sitenin havuzuna girdi. Ne arabada biri vardı ne havuzda. Araba çalındı diye ihbar edilmiş. Üstelik sen daha almadan.',
    'Sitede hız sınırı 10. Polis altı kasisi tek tek geçerek geliyor. O sırada telefonundaki delilleri ayıkla. Hepsini silersen de anlarlar.',
  ],
  owner: 'Tolga’nın telefonu',
  clock: '18.40',
  arrival: { steps: 6, at: 'Polis {n}. kasiste', waiting: 'Polis site kapısında kayıt oluyor', delay: 'Güvenlik polise ziyaretçi kartı arıyor', late: 'Süren doldu. Telefon elinde, Kuğu havuzda.' },
  threads, photos, notes, voices, balance: '1.340 TL', bank, favors, live, evidence, questions: withLive(questions, live), endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'aile' : 'itiraf';
    if (t.suspicion >= ARREST_AT) return 'karakol';
    if (flagged(t, 'turned')) return 'sigorta';
    // A written confession she has read cannot be talked away; only a bigger fraud distracts her.
    if (t.caughtBy.includes('c2')) return 'karakol';
    if (flagged(t, 'swimmer')) return 'yonetici';
    if (flagged(t, 'framed') || claimed(t, 'cenk')) return 'cenk';
    if (claimed(t, 'eser')) return 'eser';
    return 'yirttin';
  },
};
