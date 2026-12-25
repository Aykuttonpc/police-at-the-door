import { Alive, Enter } from '../ui/motion';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Text } from '../ui/Text';
import type { CaseFile, Talk } from '../game/types';
import { t } from '../i18n';
import { Album } from '../ui/Album';
import { EndingArt } from '../ui/Art';
import { Button } from '../ui/Button';
import { Confetti } from '../ui/Confetti';
import { Cases } from '../ui/Cases';
import { More } from '../ui/More';
import { RankCard } from '../ui/Rank';
import type { Rank } from '../ui/ranks';
import { ShareBox } from '../ui/ShareBox';
import { F, U } from '../ui/theme';

type Props = { rank: Rank; up: boolean; gift: string | null; file: CaseFile; talk: Talk; found: string[]; locked: string[]; onCase: (id: string) => void; onAgain: () => void; onHome: () => void };

export function Ending({ rank, up, gift, file, talk, found, onAgain, onHome, locked, onCase }: Props) {
  const ending = file.endingOf(talk);
  const { width } = useWindowDimensions();
  const caught = [...new Set(talk.caughtBy)];
  const helped = [...new Set(talk.helpedBy)];
  return (
    <View style={s.fill}>
    <ScrollView style={s.fill} contentContainerStyle={s.page}>
      <Enter from="pop" style={s.art}><EndingArt of={file.id} id={ending} width={Math.min(width - 32, 488)} /></Enter>
      <Enter from="stamp" delay={260}><Text maxFontSizeMultiplier={1.2} accessibilityRole="header" style={s.title}>{t(file.endings[ending].title)}</Text></Enter>
      <Enter delay={420}><Text maxFontSizeMultiplier={1.4} style={s.body}>{t(file.endings[ending].body)}</Text></Enter>
      {up && <RankCard rank={rank} up gift={gift} />}
      <More file={file} found={found} />
      {!up && <RankCard rank={rank} up={false} gift={null} />}
      <ShareBox file={file} ending={ending} talk={talk} seen={found.length} />
      {caught.length > 0 && <Proofs file={file} title={t('What gave you away')} ids={caught} />}
      {helped.length > 0 && <Proofs file={file} title={t('What helped you')} ids={helped} />}
      <Album file={file} found={found} />
      <Cases file={file} locked={locked} onOpen={onCase} />
    </ScrollView>
    <Enter delay={300} style={s.actions}>
      <Button kind="plain" onPress={onHome}>{t('Main menu')}</Button>
      <Alive kind="hop" every={3200} delay={2400} style={s.fill}><Button onPress={onAgain}>{t('Try it another way')}</Button></Alive>
    </Enter>
    {(up || !file.endings[ending].bad) && <Confetti />}
    </View>
  );
}

function Proofs({ file, title, ids }: { file: CaseFile; title: string; ids: string[] }) {
  return (
    <View style={s.box}>
      <Text maxFontSizeMultiplier={1.3} style={s.head}>{title}</Text>
      {ids.map((id) => (
        <Text key={id} maxFontSizeMultiplier={1.4} style={s.proof}><Text style={s.where}>{t(file.evidence[id].where)}: </Text>{t(file.evidence[id].text)}</Text>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  page: { padding: 16, gap: 14, paddingBottom: 36, maxWidth: 520, width: '100%', alignSelf: 'center' },
  fill: { flex: 1 },
  actions: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingVertical: 10, maxWidth: 520, width: '100%', alignSelf: 'center' },
  art: { alignItems: 'center', borderRadius: 8, overflow: 'hidden' },
  title: { fontFamily: F.title, fontSize: 43, lineHeight: 47, color: U.paper },
  body: { fontSize: 18, lineHeight: 27, color: U.soft },
  box: { backgroundColor: U.paper, borderRadius: 8, padding: 16, gap: 8 },
  head: { fontFamily: F.head, fontSize: 22, color: U.ink },
  proof: { fontSize: 16, lineHeight: 23, color: U.ink },
  where: { fontWeight: '700' },
});
