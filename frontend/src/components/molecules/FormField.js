import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppInput, AppText, Icon, IconButton } from '../atoms';
import { colors, radius, spacing } from '../../theme';

// Etiqueta + caja de texto con ícono + mensaje de error debajo
// Si es contraseña muestra el ojito para verla u ocultarla
export default function FormField({ label, icon, error, secureTextEntry, ref, onFocus, onBlur, ...inputProps }) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  const borderColor = error ? colors.error : focused ? colors.textMuted : colors.border;

  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="caption" muted>{label}</AppText>
      <View style={[styles.box, { borderColor }]}>
        {!!icon && <Icon name={icon} size={18} color={error ? colors.error : colors.textMuted} />}
        <AppInput
          ref={ref}
          style={styles.input}
          secureTextEntry={secureTextEntry && hidden}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />
        {secureTextEntry && (
          <IconButton
            name={hidden ? 'eye-outline' : 'eye-off-outline'}
            size={20}
            color={colors.textMuted}
            onPress={() => setHidden(!hidden)}
            accessibilityLabel={hidden ? 'Mostrar contraseña' : 'Ocultar contraseña'}
          />
        )}
      </View>
      {!!error && <AppText variant="caption" style={{ color: colors.error }}>{error}</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  input: { flex: 1, backgroundColor: 'transparent', borderWidth: 0, paddingHorizontal: 0 },
});