// Responsable: David.
// TODO David: tráiler con react-native-youtube-iframe (ya instalado), galería de imágenes,
// géneros, duración y botón de favorito (favoritesService.addFavorite / removeFavorite).
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { AppText, Loader, Poster, Rating } from '../components/atoms';
import { ScreenTemplate } from '../components/templates';
import { getMovieDetail } from '../services/movieService';
import { spacing } from '../theme';

export default function DetailPage({ route }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetail(id).then(setMovie);
  }, [id]);

  if (!movie) return <Loader />;

  return (
    <ScreenTemplate edges={[]}>
      <View style={{ padding: spacing.md, gap: spacing.md, alignItems: 'center' }}>
        <Poster path={movie.poster_path} width={200} />
        <AppText variant="title" style={{ textAlign: 'center' }}>{movie.title}</AppText>
        <Rating value={movie.vote_average} />
        <AppText muted>{movie.overview}</AppText>
      </View>
    </ScreenTemplate>
  );
}
