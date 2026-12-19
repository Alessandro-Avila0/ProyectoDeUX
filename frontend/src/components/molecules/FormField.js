import { View } from 'react-native';
import { AppInput, AppText } from '../atoms';
import { spacing } from '../../theme';

export default function FormField({ label, ...inputProps }) {
  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="caption" muted>{label}</AppText>
      <AppInput {...inputProps} />
    </View>
  );
}
