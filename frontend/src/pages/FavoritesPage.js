// Responsable: Juan.
// TODO Juan: botón para quitar favorito y pull-to-refresh.
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { MovieGrid } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { getFavorites } from '../services/favoritesService';

export default function FavoritesPage({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  // Recarga cada vez que el usuario entra a la pestaña.
  useFocusEffect(
    useCallback(() => {
      getFavorites().then((favs) =>
        setFavorites(favs.map((f) => ({ id: f.movieId, title: f.title, poster_path: f.posterPath })))
      );
    }, [])
  );

  return (
    <ScreenTemplate title="Favoritos" scroll={false}>
      <MovieGrid
        movies={favorites}
        emptyText="Aún no tienes favoritos"
        onPressMovie={(m) => navigation.navigate('Detail', { id: m.id, title: m.title })}
      />
    </ScreenTemplate>
  );
}
