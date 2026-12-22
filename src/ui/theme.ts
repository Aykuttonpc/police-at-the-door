import { Platform } from 'react-native';

/** Colours of the drawn world. */
export const C = {
  tile: '#2A3A9E',
  tileDeep: '#16206F',
  tileSoft: '#4C7A67',
  plaster: '#EFE8D8',
  paper: '#FBF7EC',
  ink: '#1D2926',
  inkSoft: '#56625D',
  line: '#D6CDB8',
  mustard: '#E3A72F',
  brick: '#B23B27',
  sky: '#B9D3D6',
  chair: '#7C2F3B',
};

/** Colours of the interface: a night street lit by the patrol car and by the windows. */
export const U = {
  night: '#0E1454',
  deep: '#16206F',
  wall: '#2336C9',
  edge: '#6F83FF',
  soft: '#DDE2FF',
  haze: '#C9D2FF',
  paper: '#FFFFFF',
  ink: '#12103A',
  inkSoft: '#55527A',
  line: '#D9D8EE',
  lamp: '#FFD23F',
  siren: '#D9203A',
  mine: '#D5DBFF',
  their: '#EEEDF7',
  proof: '#FFE27A',
  proofInk: '#5C4700',
};

export const F = {
  // iOS knows an embedded font by the name inside the file, the others by the file's name.
  title: Platform.OS === 'ios' ? 'BarlowCondensed-ExtraBold' : 'BarlowCondensed_800ExtraBold',
  head: Platform.OS === 'ios' ? 'BarlowCondensed-Bold' : 'BarlowCondensed_700Bold',
};
