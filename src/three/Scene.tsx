import AsyncStorage from '@react-native-async-storage/async-storage';
import { Component, useState, type ReactNode } from 'react';
import { View } from 'react-native';

// A frozen phone can't report it, so each opening leaves a mark that only a living app wipes. Two left behind mean flat drawings.
const MARK_KEY = 'sahne';
let marks = 0;
AsyncStorage.getItem(MARK_KEY).then((v) => { marks = Number(v) || 0; }).catch(() => {});
const mark = () => { AsyncStorage.setItem(MARK_KEY, String(marks + 1)).catch(() => {}); };
const wipe = () => { marks = 0; AsyncStorage.removeItem(MARK_KEY).catch(() => {}); };

type Props = { flat: ReactNode; children: (onReady: () => void) => ReactNode };

/** The flat drawing takes over when 3D can't open, so the game stays playable. */
export function Scene({ flat, children }: Props) {
  const [deep] = useState(() => marks < 2);
  return deep ? <Guard flat={flat}>{children}</Guard> : flat;
}

const PATIENCE_MS = 12000;

class Guard extends Component<Props, { failed: boolean; shown: boolean }> {
  state = { failed: false, shown: false };
  timer?: ReturnType<typeof setTimeout>;
  static getDerivedStateFromError() { return { failed: true }; }
  // A surface or model that never arrives throws nothing; without this the box would stay empty.
  componentDidMount() { mark(); this.timer = setTimeout(() => this.setState({ failed: true }), PATIENCE_MS); }
  componentWillUnmount() { clearTimeout(this.timer); wipe(); }
  // The first frames are drawn after this, and they are where a phone would freeze.
  ready = () => { clearTimeout(this.timer); this.timer = setTimeout(wipe, 1500); this.setState({ shown: true }); };
  render() {
    if (this.state.failed) return this.props.flat;
    // The drawing holds the place while the models load; the canvas keeps one spot in the tree so it isn't rebuilt.
    return (
      <View style={{ width: '100%', alignItems: 'center' }}>
        <View style={this.state.shown ? { width: '100%' } : { position: 'absolute', width: '100%', opacity: 0 }}>{this.props.children(this.ready)}</View>
        {!this.state.shown && this.props.flat}
      </View>
    );
  }
}
