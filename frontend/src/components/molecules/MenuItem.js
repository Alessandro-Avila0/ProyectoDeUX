import { Pressable, StyleSheet } from 'react-native';
import { AppText, Icon } from '../atoms';
import { colors, radius, spacing } from '../../theme';

// Fila de menu. ícono + texto + flecha 
// Se usa en el Perfil
export default function MenuItem({ icon, label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
    >
      <Icon name={icon} size={22} color={colors.primary} />
      <AppText style={{ flex: 1 }}>{label}</AppText>
      <Icon name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
  },
});