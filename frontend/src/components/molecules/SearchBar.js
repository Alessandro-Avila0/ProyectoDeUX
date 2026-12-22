import { AppInput } from '../atoms';

export default function SearchBar({ value, onChangeText, placeholder = 'Buscar película...', ...props }) {
  return (
    <AppInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      autoCorrect={false}
      accessibilityLabel="Buscar película"
      {...props}
    />
  );
}
