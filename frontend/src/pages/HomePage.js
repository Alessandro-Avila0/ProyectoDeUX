// Responsable: David. Base funcionando con datos de prueba.
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Loader } from '../components/atoms';
import { ErrorMessage } from '../components/molecules';
import { MovieCarousel } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { getNowPlaying, getTopRated, getUpcoming } from '../services/movieService';
import { getErrorMessage } from '../services/api';
import { spacing } from '../theme';

export default function HomePage({ navigation }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getNowPlaying(), getUpcoming(), getTopRated()])
      .then(([nowPlaying, upcoming, topRated]) => setData({ nowPlaying, upcoming, topRated }))
      .catch((e) => setError(getErrorMessage(e)));
  }, []);

  const openDetail = (movie) => navigation.navigate('Detail', { id: movie.id, title: movie.title });

  if (error) return <ScreenTemplate title="Películas"><View style={{ padding: spacing.md }}><ErrorMessage message={error} /></View></ScreenTemplate>;
  if (!data) return <Loader />;

  return (
    <ScreenTemplate title="Películas">
      <View style={{ gap: spacing.lg }}>
        <MovieCarousel title="Now Playing" movies={data.nowPlaying} onPressMovie={openDetail} />
        <MovieCarousel title="Upcoming" movies={data.upcoming} onPressMovie={openDetail} />
        <MovieCarousel title="Top Rated" movies={data.topRated} onPressMovie={openDetail} />
      </View>
    </ScreenTemplate>
  );
}
