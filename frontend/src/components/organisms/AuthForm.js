import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppButton, AppText, Icon } from '../atoms';
import { FormField } from '../molecules';
import { colors, radius, spacing } from '../../theme';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_PASSWORD = 6;

// revisa cada campo y devuelve un mensaje claro por cada error
function validate({ name, email, password, confirm }, isRegister) {
  const errors = {};
  if (isRegister && name.trim().length < 2) {
    errors.name = name.trim() ? 'El nombre debe tener al menos 2 letras.' : 'Escribe tu nombre.';
  }
  if (!email.trim()) errors.email = 'Escribe tu correo.';
  else if (!EMAIL_REGEX.test(email.trim())) errors.email = 'El correo no es válido. Ejemplo: nombre@correo.com';
  if (!password) errors.password = 'Escribe tu contraseña.';
  else if (isRegister && password.length < MIN_PASSWORD) {
    errors.password = `La contraseña debe tener al menos ${MIN_PASSWORD} caracteres.`;
  }
  if (isRegister) {
    if (!confirm) errors.confirm = 'Vuelve a escribir tu contraseña.';
    else if (confirm !== password) errors.confirm = 'Las contraseñas no coinciden.';
  }
  return errors;
}

export default function AuthForm({ mode = 'login', onSubmit }) {
  const isRegister = mode === 'register';
  const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  // Los errores aparecen despues del primer intento y se actualizan mientras escribe
  const errors = submitted ? validate(values, isRegister) : {};

  const change = (field) => (text) => {
    setValues((v) => ({ ...v, [field]: text }));
    setServerError('');
  };

  const handleSubmit = async () => {
    if (loading) return;
    setSubmitted(true);
    if (Object.keys(validate(values, isRegister)).length > 0) return;
    setLoading(true);
    try {
      await onSubmit({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });
    } catch (e) {
      setServerError(e.message);
      setLoading(false);
    }
  };

  return (
    <View style={{ gap: spacing.md }}>
      {isRegister && (
        <FormField
          label="Nombre"
          icon="person-outline"
          placeholder="Tu nombre"
          value={values.name}
          onChangeText={change('name')}
          error={errors.name}
          autoCapitalize="words"
          autoComplete="name"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => emailRef.current?.focus()}
        />
      )}
      <FormField
        ref={emailRef}
        label="Correo"
        icon="mail-outline"
        placeholder="nombre@correo.com"
        value={values.email}
        onChangeText={change('email')}
        error={errors.email}
        keyboardType="email-address"
        autoComplete="email"
        autoCorrect={false}
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <FormField
        ref={passwordRef}
        label="Contraseña"
        icon="lock-closed-outline"
        placeholder={isRegister ? `Mínimo ${MIN_PASSWORD} caracteres` : 'Tu contraseña'}
        value={values.password}
        onChangeText={change('password')}
        error={errors.password}
        secureTextEntry
        autoComplete={isRegister ? undefined : 'current-password'}
        returnKeyType={isRegister ? 'next' : 'go'}
        submitBehavior={isRegister ? 'submit' : 'blurAndSubmit'}
        onSubmitEditing={isRegister ? () => confirmRef.current?.focus() : handleSubmit}
      />
      {isRegister && (
        <FormField
          ref={confirmRef}
          label="Confirmar contraseña"
          icon="lock-closed-outline"
          placeholder="Repite tu contraseña"
          value={values.confirm}
          onChangeText={change('confirm')}
          error={errors.confirm}
          secureTextEntry
          returnKeyType="go"
          onSubmitEditing={handleSubmit}
        />
      )}

      {/* Error que responde el servidor (correo repetido, contraseña incorrecta, sin internet...) */}
      {!!serverError && (
        <View style={styles.banner} accessibilityRole="alert">
          <Icon name="alert-circle" size={20} color={colors.error} />
          <AppText variant="caption" style={styles.bannerText}>{serverError}</AppText>
        </View>
      )}

      <AppButton
        title={isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
        onPress={handleSubmit}
        loading={loading}
        style={{ marginTop: spacing.sm }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md - 4,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255, 90, 95, 0.12)',
  },
  bannerText: { color: colors.error, flex: 1 },
});