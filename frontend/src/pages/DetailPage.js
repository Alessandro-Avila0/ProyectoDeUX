// underwaterrr
import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { View } from 'react-native';
import { AppText, IconButton, Loader, Poster, Rating } from '../components/atoms';
import { ErrorState, MovieMeta, Toast } from '../components/molecules';
import { ImageGallery, TrailerPlayer } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { getMovieDetail } from '../services/movieService';
import { addFavorite, getFavorites, removeFavorite } from '../services/favoritesService';
import { getErrorMessage } from '../services/api';
import { colors, spacing } from '../theme';

// Usa el tráiler oficial
// } si no hay, el primer video de yt
const pickTrailer = (videos = []) => videos.find((video) => video.type === 'Trailer') ?? videos[0] ?? null;

export default function DetailPage({ route, navigation }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const load = useCallback(async () => {
    setError('');
    setMovie(null);
    try {
      setMovie(await getMovieDetail(id));
    } catch (e) {
      setError(getErrorMessage(e));
      return;
    }
    // Si falla la lista de favoritos la pantalla igual se muestra 
    // (el corazón queda vacío).
    getFavorites()
      .then((favorites) => setIsFavorite(favorites.some((f) => Number(f.movieId) === Number(id))))
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const showToast = (text, icon, iconColor) => setToast({ id: Date.now(), text, icon, iconColor });

  const toggleFavorite = useCallback(async () => {
    if (!movie || saving) return;
    const next = !isFavorite;
    setIsFavorite(next); // el corazón cambia al instante
    setSaving(true);
    try {
      if (next) {
        await addFavorite({ movieId: movie.id, title: movie.title, posterPath: movie.poster_path });
        showToast('Agregada a tus favoritos', 'heart', colors.primary);
      } else {
        await removeFavorite(movie.id);
        showToast('Quitada de tus favoritos', 'heart-dislike-outline', colors.textMuted);
      }
    } catch (e) {
      setIsFavorite(!next); // si falla el corazón regresa como estaba
      showToast(getErrorMessage(e), 'alert-circle', colors.error);
    } finally {
      setSaving(false);
    }
  }, [movie, isFavorite, saving]);

  // corazon en la barra de arriba a la derecha
  useLayoutEffect(() => {
    navigation.setOptions({
      headerBackButtonDisplayMode: 'minimal',
      headerRight: () =>
        movie ? (
          <IconButton
            name={isFavorite ? 'heart' : 'heart-outline'}
            color={isFavorite ? colors.primary : colors.text}
            onPress={toggleFavorite}
            accessibilityLabel={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          />
        ) : null,
    });
  }, [navigation, movie, isFavorite, toggleFavorite]);

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!movie) return <Loader />;

  const trailer = pickTrailer(movie.videos);

  return (
    <View style={{ flex: 1 }}>
      <ScreenTemplate edges={[]}>
        <TrailerPlayer videoKey={trailer?.key} backdropPath={movie.backdrop_path} />

        <View style={{ padding: spacing.md, gap: spacing.md }}>
          <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <Poster path={movie.poster_path} width={110} />
            <View style={{ flex: 1, gap: spacing.sm }}>
              <AppText variant="subtitle">{movie.title}</AppText>
              {!!movie.tagline && (
                <AppText variant="caption" muted style={{ fontStyle: 'italic' }}>{movie.tagline}</AppText>
              )}
              <Rating value={movie.vote_average} style={{ fontSize: 16 }} />
              <MovieMeta releaseDate={movie.release_date} runtime={movie.runtime} genres={movie.genres} />
            </View>
          </View>

          <AppText variant="subtitle">Sinopsis</AppText>
          <AppText muted={!movie.overview}>
            {movie.overview || 'Esta película todavía no tiene descripción.'}
          </AppText>

          <AppText variant="subtitle">Imágenes</AppText>
        </View>

        <ImageGallery images={movie.images} />
      </ScreenTemplate>

      {toast && (
        <Toast
          key={toast.id}
          message={toast.text}
          icon={toast.icon}
          iconColor={toast.iconColor}
          onHide={() => setToast(null)}
        />
      )}
    </View>
  );
}

//Me tira pa' que yo la pruebe
//Se pone olorosa y me gusta cómo huele (cómo huele)
//Instagram privado pa' que nadie la vele
//Se puso bonita porque sabe que hoy se bebe

//A portarse mal, pa' sentirse bien (bien)
//No quería fumar, pero le dio al pen (sí)
//Una Barbie, pero no busca un Ken (no)
//Siempre le llego cuando dice: Ven