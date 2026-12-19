import { Text } from 'react-native';
import { colors, typography } from '../../theme';

export default function AppText({ variant = 'body', muted, style, children, ...props }) {
  return (
    <Text
      style={[typography[variant], { color: muted ? colors.textMuted : colors.text }, style]}
      {...props}
    >
      {children}
    </Text>
  );
}
