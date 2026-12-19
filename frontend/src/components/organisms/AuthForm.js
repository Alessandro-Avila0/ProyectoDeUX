import { useState } from 'react';
import { View } from 'react-native';
import { AppButton } from '../atoms';
import { ErrorMessage, FormField } from '../molecules';
import { spacing } from '../../theme';


export default function AuthForm({ mode = 'login', onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isRegister = mode === 'register';

  const handleSubmit = async () => {
    if (!email || !password || (isRegister && !name)) {
      setError('Completa todos los campos');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await onSubmit({ name, email, password });
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  };

  return (
    <View style={{ gap: spacing.md }}>
      {isRegister && <FormField label="Nombre" value={name} onChangeText={setName} autoCapitalize="words" />}
      <FormField label="Correo" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <FormField label="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      <ErrorMessage message={error} />
      <AppButton title={isRegister ? 'Crear cuenta' : 'Iniciar sesión'} onPress={handleSubmit} loading={loading} />
    </View>
  );
}
