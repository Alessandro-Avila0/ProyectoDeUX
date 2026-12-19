import { AppInput } from '../atoms';

export default function SearchBar({ value, onChangeText, placeholder = 'Buscar película...' }) {
  return <AppInput value={value} onChangeText={onChangeText} placeholder={placeholder} autoCorrect={false} />;
}
