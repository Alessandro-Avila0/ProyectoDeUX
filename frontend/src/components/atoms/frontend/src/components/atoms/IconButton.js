import { Pressable } from 'react-native';
import Icon from './Icon';

// Ícono que se puede presionar (el heart de favoritos).
export default function IconButton({ name, size = 24, color, onPress, accessibilityLabel, style }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [{ padding: 4, opacity: pressed ? 0.6 : 1 }, style]}
    >
      <Icon name={name} size={size} color={color} />
    </Pressable>
  );
}