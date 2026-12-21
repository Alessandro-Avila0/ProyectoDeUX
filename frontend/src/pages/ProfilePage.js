import { Alert, View } from 'react-native';
import { AppButton, AppText, Avatar } from '../components/atoms';
import { MenuItem } from '../components/molecules';
import { ScreenTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { spacing } from '../theme';

export default function ProfilePage({ navigation }) {
  const { user, logout } = useAuth();
  const name = user?.name || 'Usuario';

  // Pide confirmacion antes de cerrar sesión para no salir por accidente
  const confirmLogout = () => {
    Alert.alert('¿Cerrar sesión?', 'Tendrás que volver a ingresar tu correo y contraseña.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Cerrar sesión', style: 'destructive', onPress: logout },
    ]);
  };

  const showAbout = () => {
    Alert.alert(
      'CineApp',
      'Versión 1.0.0\nProyecto Final de Experiencia de Usuario, UNITEC.\n\nEste producto usa la API de TMDB, pero no está avalado ni certificado por TMDB.',
    );
  };

  return (
    <ScreenTemplate title="Perfil">
      <View style={{ padding: spacing.md, gap: spacing.xl }}>
        <View style={{ alignItems: 'center', gap: spacing.sm }}>
          <Avatar name={name} />
          <AppText variant="subtitle" style={{ marginTop: spacing.sm }}>{name}</AppText>
          {!!user?.email && <AppText muted>{user.email}</AppText>}
        </View>

        <View style={{ gap: spacing.sm }}>
          <MenuItem icon="heart-outline" label="Mis favoritos" onPress={() => navigation.navigate('Favorites')} />
          <MenuItem icon="information-circle-outline" label="Acerca de CineApp" onPress={showAbout} />
        </View>

        <AppButton title="Cerrar sesión" variant="outline" onPress={confirmLogout} />
      </View>
    </ScreenTemplate>
  );
}