import { AuthForm } from '../components/organisms';
import { AuthTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';

// mensajes claros segun lo que respondio el servidor
const loginErrorMessage = (e) => {
  const status = e?.response?.status;
  if (status === 400 || status === 401 || status === 404) return 'Correo o contraseña incorrectos.';
  if (e?.request && !e?.response) return 'No se pudo conectar con el servidor. Revisa tu internet e inténtalo de nuevo.';
  return getErrorMessage(e);
};

export default function LoginPage({ navigation }) {
  const { login } = useAuth();

  const handleLogin = async ({ email, password }) => {
    try {
      await login(email, password);
    } catch (e) {
      throw new Error(loginErrorMessage(e));
    }
  };

  return (
    <AuthTemplate
      title="Bienvenido a CineApp"
      subtitle="Inicia sesión para ver tus películas favoritas"
      footerText="¿No tienes cuenta?"
      footerLink="Regístrate"
      onFooterPress={() => navigation.navigate('Register')}
    >
      <AuthForm mode="login" onSubmit={handleLogin} />
    </AuthTemplate>
  );
}