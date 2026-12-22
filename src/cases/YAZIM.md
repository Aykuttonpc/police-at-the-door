# Vaka yazım kılavuzu

Örnek: `src/cases/asansor.ts`, İngilizcesi `src/i18n/en.ts` (Threads başlığından sonrası), motor `src/game/engine.ts`, tipler `src/game/types.ts`. Önce bunların hepsini oku.

## Vaka başına dosyalar (id = dugun | araba | ofis)
- `src/cases/<id>.ts`: `export const <id>: CaseFile`. Asansörle aynı yapı ve göreli içe aktarmada `.ts` uzantısı.
- `src/i18n/<id>.ts`: `export const <ID>_EN: Record<string, string>`, anahtar Türkçe cümle. `en.ts`'te zaten bulunan ortak cümle de olsa vakanın kullandığı her cümleyi buraya yaz; `en.ts`'e dokunma.
- `src/cases/<id>.test.ts`: `play.ts`'teki `outcomes`/`phone` ile denge testleri + sözlük testi (her cümle var, fazlası yok, yer tutucular aynı, İngilizcede Türkçe harf/ad/TL yok).
- `src/art/<id>.tsx`: react-native-svg çizimleri. `export function Ending({ id }: { id: string })` 300×168 tuvale çizer (yalnız `<G>` döndürür, zemin dahil), `export function Arrival({ progress, height }: { progress: number; height: number })` girişte polisin yaklaşmasını gösterir (0→1, tam `<Svg>`, `accessibilityLabel` t ile). Ekranlardaki yazılar `t('…')`. Biçim dili `src/ui/Art.tsx` ve `src/ui/Building.tsx`.
- `scripts/fotolar_<id>.py`: `modeller.py` yardımcılarını içe aktarır; `<id>_<foto>.jpg` ve üzerinde yazı varsa `<id>_<foto>_en.jpg` üretir. Yeni renk gerekiyorsa `COLORS.update` ile bu dosyada ekle.

## Metin kuralları (testler bunlara bakar)
- Vaka dosyasında `text:` ve `reply:` değerleri tek tırnaklı düz metin olsun (şablon dizesi yok); kesme işareti hep ’ yazılır. Sayı `{n}` ile girer.
- Zaman biçimi: `Pzt 09.12`, `Dün 13.20`, `14 Eyl`, `18.32`, ses uzunluğu `0.14`. Bunlar çevrilmez.
- Banka delil kimlikleri `bank` ile, gönderilen iyilik mesajı `fav_<sohbet>` ile başlar ve ikisinin de `evidence` kaydı bulunur.
- Polis bütün vakalarda Komiser Selma (İngilizcede Detective Sloane). Yorgun, zeki, kuru mizahlı.

## Ölçek
7 sohbet / yaklaşık 38 mesaj, 6 fotoğraf, 6 not, 4 ses kaydı, 7–8 banka satırı, 4 iyilik, 12 soru, 8 son, 3 canlı mesaj.
Masum görünen ama silinmemesi gereken şeyler (lehine delil) ve silinince boşluğu belli olan şeyler olsun. Oyuncunun suçu yanında ikinci bir kişinin daha büyük suçu saklı olsun; onu ortaya çıkarmak zor bir son olsun.

### Canlı mesajlar (`live`)
- Vaka başına üç mesaj, geliş sırasıyla; kimlikler `new_` ile başlar, cevaplar `new_<ad>_a` ve `new_<ad>_b`. Üçünün de `evidence` kaydı olur.
- Gönderen, var olan bir sohbetin kişisidir. Mesaj 12 saniyede okunup cevaplanır: en çok iki kısa cümle, cevap tek satır.
- Her cevabın en az bir `reads` satırı olur: polis o soruda o seçeneği duyunca cevabı yüzüne okur. Lehineyse `delta` eksi ve `good: true`. İki cevap da masum görünsün, biri bir hikâyeyi tutsun, öteki başkasını bozsun.
- Mesaj hiç gelmemiş olabilir; soru ve seçenekler ona dayanmaz.
- `live.test.ts` dengeyi her mesaj ve cevapla yeniden dener. Yeni vakayı oradaki listeye ekle.

## Denge (her cevap yolu gezilerek)
- Hiç silmeyen yalanla kurtulamaz; yalnız zor "asıl suçlu" sonu %6'nın altında açık kalır ve itiraf hep mümkündür.
- Her şeyi silen, hangi iyiliği seçerse seçsin %5'ten az kurtulur.
- Doğru delili silen %10 ile %80 arasında kurtulur; en az altı ayrı doğru telefon denenir.
- Yedi sonun hepsine ulaşılır. Gönderilen iyilik mesajı silinmezse aleyhe delildir.
- Yakalanma sonu `bad: true` ve listede sonda.

## Önce Amerika
Asıl pazar ABD. Olay, mekân, âdet, para ve espri önce Amerikalı oyuncu için kurulur; İngilizce metin asıl metindir ve en çok emek ona gider. Türkçesi aynı olayın Türk oyuncuya uyarlamasıdır (kodda anahtar yine Türkçe cümledir). Yalnız Türkiye'de anlaşılan bir ayrıntı olay örgüsünü taşımaz. Fotoğraf ve çizimlerde mekân Amerikan görünür; yazılı olanların iki dili de olur.

## Ton
Kısa cümle, kuru mizah, somut ayrıntı. Kimse şaka yaptığını bilmez. Küfür, şiddet, cinsellik, siyaset, din ve gerçek marka/kişi adı yok.
İngilizcesi çeviri değil uyarlama: Amerikalı ad, para, âdet ve espri. Türkçe bilmeyen biri başka dilden geldiğini anlamamalı. Rakamlar ve olay örgüsü iki dilde de kendi içinde tutarlı.
