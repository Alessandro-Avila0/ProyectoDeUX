// Responsable: David.
import { View } from 'react-native';
import { AppButton, AppText } from '../components/atoms';
import { ScreenTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { spacing } from '../theme';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  return (
    <ScreenTemplate title="Perfil">
      <View style={{ padding: spacing.md, gap: spacing.md }}>
        <AppText variant="subtitle">{user?.name}</AppText>
        <AppText muted>{user?.email}</AppText>
        <AppButton title="Cerrar sesión" variant="outline" onPress={logout} />
      </View>
    </ScreenTemplate>
  );
}
