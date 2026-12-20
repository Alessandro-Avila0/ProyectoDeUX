// Responsable: Juan.
// Lista de favoritos del usuario: se recarga al entrar a la pestaña, tiene pull-to-refresh
// y cada tarjeta trae un botón ✕ para quitarla (con confirmación).
import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Loader } from '../components/atoms';
import { ErrorMessage } from '../components/molecules';
import { MovieGrid } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { getFavorites, removeFavorite } from '../services/favoritesService';
import { getErrorMessage } from '../services/api';
import { spacing } from '../theme';

// El backend guarda { movieId, title, posterPath }; MovieGrid usa los nombres de TMDB.
const toMovie = (f) => ({ id: f.movieId, title: f.title, poster_path: f.posterPath });

export default function FavoritesPage({ navigation }) {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const favs = await getFavorites();
      setFavorites(favs.map(toMovie));
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, []);

  // Recarga cada vez que el usuario entra a la pestaña (por si agregó uno desde el detalle).
  useFocusEffect(
    useCallback(() => {
      load().finally(() => setLoading(false));
    }, [load])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const remove = async (movie) => {
    const previous = favorites;
    setFavorites((list) => list.filter((m) => m.id !== movie.id)); // se quita al instante
    try {
      await removeFavorite(movie.id);
    } catch (e) {
      setFavorites(previous); // si falla, se devuelve a la lista
      setError(getErrorMessage(e));
    }
  };

  const confirmRemove = (movie) =>
    Alert.alert('Quitar de favoritos', `¿Quitar "${movie.title}" de tus favoritos?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Quitar', style: 'destructive', onPress: () => remove(movie) },
    ]);

  if (loading) return <Loader />;

  return (
    <ScreenTemplate title="Favoritos" scroll={false}>
      {error !== '' && (
        <View style={{ paddingHorizontal: spacing.md }}>
          <ErrorMessage message={error} />
        </View>
      )}
      <MovieGrid
        movies={favorites}
        emptyText="Aún no tienes favoritos. Agrega uno desde el detalle de una película."
        refreshing={refreshing}
        onRefresh={onRefresh}
        onRemoveMovie={confirmRemove}
        onPressMovie={(m) => navigation.navigate('Detail', { id: m.id, title: m.title })}
      />
    </ScreenTemplate>
  );
}
