import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText, Icon, IconButton } from '../atoms';
import { colors, radius, spacing } from '../../theme';

// plantilla de Login y Registro. logo, título, formulario y enlace de abajo
// El teclado no tapa los campos. en iPhone se ajusta el ScrollView y en Android el KeyboardAvoidingView.
export default function AuthTemplate({ title, subtitle, onBack, footerText, footerLink, onFooterPress, children }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'android' ? 'padding' : undefined}>
        {onBack && (
          <IconButton name="arrow-back" size={26} onPress={onBack} accessibilityLabel="Volver" style={styles.back} />
        )}
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logo}>
              <Icon name="film" size={36} />
            </View>
            <AppText variant="title" style={styles.center}>{title}</AppText>
            {!!subtitle && <AppText muted style={styles.center}>{subtitle}</AppText>}
          </View>

          {children}

          {!!footerText && (
            <View style={styles.footer}>
              <AppText muted>{footerText}</AppText>
              <Pressable onPress={onFooterPress} hitSlop={8} accessibilityRole="link">
                <AppText style={styles.link}>{footerLink}</AppText>
              </Pressable>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start', marginLeft: spacing.md, marginTop: spacing.sm },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.xl },
  header: { alignItems: 'center', gap: spacing.sm },
  logo: {
    width: 72,
    height: 72,
    borderRadius: radius.round,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  center: { textAlign: 'center' },
  footer: { flexDirection: 'row', justifyContent: 'center', gap: spacing.xs },
  link: { color: colors.primary, fontWeight: '700' },
});