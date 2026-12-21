import { useLayoutEffect } from 'react';
import { AuthForm } from '../components/organisms';
import { AuthTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../services/api';

// mensajes claros según lo que respondio el servidor
const registerErrorMessage = (e) => {
  if (e?.response?.status === 409) return 'Ya existe una cuenta con ese correo. Inicia sesión o usa otro correo.';
  if (e?.request && !e?.response) return 'No se pudo conectar con el servidor. Revisa tu internet e inténtalo de nuevo.';
  return getErrorMessage(e);
};

export default function RegisterPage({ navigation }) {
  const { register } = useAuth();

  // Se oculta la barra de arriba. la plantilla ya trae su propia flecha para volver
  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const handleRegister = async ({ name, email, password }) => {
    try {
      await register(name, email, password);
    } catch (e) {
      throw new Error(registerErrorMessage(e));
    }
  };

  return (
    <AuthTemplate
      title="Crea tu cuenta"
      subtitle="Regístrate para guardar tus películas favoritas"
      onBack={() => navigation.goBack()}
      footerText="¿Ya tienes cuenta?"
      footerLink="Inicia sesión"
      onFooterPress={() => navigation.goBack()}
    >
      <AuthForm mode="register" onSubmit={handleRegister} />
    </AuthTemplate>
  );
}