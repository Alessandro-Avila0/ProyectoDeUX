import { View } from 'react-native';
import AppText from './AppText';
import { colors } from '../../theme';

// saca las iniciales del nombre "David Hernández" → "DH"
const initials = (name = '') => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return (first + last).toUpperCase();
};

// circulo con las iniciales del usuario
export default function Avatar({ name, size = 96 }) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Avatar de ${name}`}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText style={{ fontSize: size * 0.38, fontWeight: '700' }}>{initials(name)}</AppText>
    </View>
  );
}