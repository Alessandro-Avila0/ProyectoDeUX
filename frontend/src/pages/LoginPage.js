// Responsable: David (mejorar diseño). Ya funciona con AuthContext.
import { View } from 'react-native';
import { AppButton, AppText } from '../components/atoms';
import { AuthForm } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import { spacing } from '../theme';

export default function LoginPage({ navigation }) {
  const { login } = useAuth();
  const handleLogin = async ({ email, password }) => {
    try {
      await login(email, password);
    } catch (e) {
      throw new Error(getErrorMessage(e));
    }
  };
  return (
    <ScreenTemplate>
      <View style={{ padding: spacing.lg, gap: spacing.lg, marginTop: spacing.xl }}>
        <AppText variant="title">Bienvenido</AppText>
        <AuthForm mode="login" onSubmit={handleLogin} />
        <AppButton title="Crear una cuenta" variant="outline" onPress={() => navigation.navigate('Register')} />
      </View>
    </ScreenTemplate>
  );
}
