import { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, View } from 'react-native';
import { AppText, Loader } from '../components/atoms';
import { ErrorMessage, ErrorState, SearchBar } from '../components/molecules';
import { MovieCarousel, TopRankedCarousel } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { useAuth } from '../context/AuthContext';
import { getNowPlaying, getTopRated, getUpcoming } from '../services/movieService';
import { getErrorMessage } from '../services/api';
import { colors, spacing } from '../theme';

export default function HomePage({ navigation }) {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    setError('');
    try {
      const [nowPlaying, upcoming, topRated] = await Promise.all([getNowPlaying(), getUpcoming(), getTopRated()]);
      setData({ nowPlaying, upcoming, topRated });
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // deslizar hacia abajo para recargar
  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const retry = () => {
    setData(null);
    load();
  };

  const openDetail = (movie) => navigation.navigate('Detail', { id: movie.id, title: movie.title });

  if (error && !data) {
    return (
      <ScreenTemplate scroll={false}>
        <ErrorState message={error} onRetry={retry} />
      </ScreenTemplate>
    );
  }
  if (!data) return <Loader />;

  const firstName = user?.name?.split(' ')[0];

  return (
    <ScreenTemplate scroll={false}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} colors={[colors.primary]} />
        }
        contentContainerStyle={{ paddingBottom: spacing.xl, gap: spacing.lg }}
      >
        <View style={{ paddingHorizontal: spacing.md, paddingTop: spacing.md, gap: spacing.md }}>
          <View style={{ gap: spacing.xs }}>
            {!!firstName && <AppText muted>Hola, {firstName}</AppText>}
            <AppText variant="title">¿Qué quieres ver hoy?</AppText>
          </View>

          {/* Atajo: al tocar el buscador se abre la pestaña Buscar */}
          <Pressable
            onPress={() => navigation.navigate('Search')}
            accessibilityRole="button"
            accessibilityLabel="Ir a buscar películas"
          >
            <View pointerEvents="none">
              <SearchBar value="" editable={false} />
            </View>
          </Pressable>

          {/* Si falla al recargar se avisa sin borrar lo que ya se ve */}
          <ErrorMessage message={error} />
        </View>

        <TopRankedCarousel title="Top 10 mejor calificadas" movies={data.topRated.slice(0, 10)} onPressMovie={openDetail} />
        <MovieCarousel title="En cartelera" movies={data.nowPlaying} onPressMovie={openDetail} />
        <MovieCarousel title="Próximamente" movies={data.upcoming} onPressMovie={openDetail} />
      </ScrollView>
    </ScreenTemplate>
  );
}