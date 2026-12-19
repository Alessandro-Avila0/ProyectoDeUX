// Responsable: David (mejorar diseño). Ya funciona con AuthContext.
import { View } from 'react-native';
import { AppText } from '../components/atoms';
import { AuthForm } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';
import { spacing } from '../theme';

export default function RegisterPage() {
  const { register } = useAuth();
  const handleRegister = async ({ name, email, password }) => {
    try {
      await register(name, email, password);
    } catch (e) {
      throw new Error(getErrorMessage(e));
    }
  };
  return (
    <ScreenTemplate edges={[]}>
      <View style={{ padding: spacing.lg, gap: spacing.lg }}>
        <AppText variant="title">Crear cuenta</AppText>
        <AuthForm mode="register" onSubmit={handleRegister} />
      </View>
    </ScreenTemplate>
  );
}
