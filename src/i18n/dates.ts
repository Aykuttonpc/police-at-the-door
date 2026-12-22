import type { Lang } from './index.ts';

const split = (list: string) => list.split(/[ |]/);
export const EN = split('Mon Tue Wed Thu Fri Sat Sun Yesterday Now|Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec');

type Dates = { words: string[]; date: string; dot?: string };
/** `date` places the day D and the month M; `dot` replaces the colon in clock times. */
export const DATES: Record<Exclude<Lang, 'en'>, Dates> = {
  de: { words: split('Mo Di Mi Do Fr Sa So Gestern Jetzt|Jan. Feb. März Apr. Mai Juni Juli Aug. Sep. Okt. Nov. Dez.'), date: 'D. M' },
  es: { words: split('lun mar mié jue vie sáb dom Ayer Ahora|ene feb mar abr may jun jul ago sep oct nov dic'), date: 'D M' },
  fr: { words: split('lun. mar. mer. jeu. ven. sam. dim. Hier Maintenant|janv. févr. mars avr. mai juin juil. août sept. oct. nov. déc.'), date: 'D M' },
  id: { words: split('Sen Sel Rab Kam Jum Sab Min Kemarin Sekarang|Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'), date: 'D M', dot: '.' },
  it: { words: split('lun mar mer gio ven sab dom Ieri Adesso|gen feb mar apr mag giu lug ago set ott nov dic'), date: 'D M' },
  ja: { words: split('月 火 水 木 金 土 日 昨日 今|1月 2月 3月 4月 5月 6月 7月 8月 9月 10月 11月 12月'), date: 'MD日' },
  ko: { words: split('월 화 수 목 금 토 일 어제 지금|1월 2월 3월 4월 5월 6월 7월 8월 9월 10월 11월 12월'), date: 'M D일' },
  nl: { words: split('ma di wo do vr za zo Gisteren Nu|jan feb mrt apr mei jun jul aug sep okt nov dec'), date: 'D M' },
  pl: { words: split('pon. wt. śr. czw. pt. sob. niedz. Wczoraj Teraz|sty lut mar kwi maj cze lip sie wrz paź lis gru'), date: 'D M' },
  pt: { words: split('seg. ter. qua. qui. sex. sáb. dom. Ontem Agora|jan. fev. mar. abr. mai. jun. jul. ago. set. out. nov. dez.'), date: 'D M' },
  ru: { words: split('пн вт ср чт пт сб вс Вчера Сейчас|янв. февр. марта апр. мая июня июля авг. сент. окт. нояб. дек.'), date: 'D M' },
  tr: { words: split('Pzt Sal Çar Per Cum Cmt Paz Dün Şimdi|Oca Şub Mar Nis May Haz Tem Ağu Eyl Eki Kas Ara'), date: 'D M', dot: '.' },
  zh: { words: split('週一 週二 週三 週四 週五 週六 週日 昨天 現在|1月 2月 3月 4月 5月 6月 7月 8月 9月 10月 11月 12月'), date: 'MD日' },
};
