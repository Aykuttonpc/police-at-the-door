import { Component, type ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Text } from './Text';
import { t } from '../i18n';
import { Button } from './Button';
import { U } from './theme';

/** Shows the error on the phone, because testers have no other log to send. */
export class Crash extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: unknown) { return { error: error instanceof Error ? error : new Error(String(error)) }; }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <ScrollView style={s.root} contentContainerStyle={s.page}>
        <Text maxFontSizeMultiplier={1.4} style={s.title}>{t('Something went wrong. Please send a screenshot of this screen.')}</Text>
        <Text selectable maxFontSizeMultiplier={1.4} style={s.detail}>{`${error.name}: ${error.message}\n${(error.stack ?? '').slice(0, 900)}`}</Text>
        <Button onPress={() => this.setState({ error: null })}>{t('Try again')}</Button>
      </ScrollView>
    );
  }
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: U.wall },
  page: { padding: 24, paddingTop: 80, gap: 16 },
  title: { fontSize: 20, lineHeight: 28, fontWeight: '700', color: U.paper },
  detail: { fontSize: 13, lineHeight: 18, color: U.soft },
});
