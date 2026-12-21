import { View } from 'react-native';
import { AppButton, AppText, Icon } from '../atoms';
import { colors, spacing } from '../../theme';

// Pantalla de error con boton para volver a intentar
export default function ErrorState({ message, onRetry }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg, gap: spacing.md }}>
      <Icon name="cloud-offline-outline" size={56} color={colors.textMuted} />
      <AppText variant="subtitle" style={{ textAlign: 'center' }}>Ups, algo salió mal</AppText>
      {!!message && <AppText muted style={{ textAlign: 'center' }}>{message}</AppText>}
      {onRetry && <AppButton title="Reintentar" onPress={onRetry} style={{ alignSelf: 'stretch' }} />}
    </View>
  );
}