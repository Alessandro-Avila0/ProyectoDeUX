// Responsable: Juan.
// Búsqueda en tiempo real: filtra sobre las películas ya cargadas (Now Playing, Upcoming y Top Rated),
// sin volver a llamar al backend en cada letra. Ignora mayúsculas y tildes.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { AppText, Loader } from '../components/atoms';
import { ErrorMessage, SearchBar } from '../components/molecules';
import { MovieGrid } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { getNowPlaying, getTopRated, getUpcoming } from '../services/movieService';
import { getErrorMessage } from '../services/api';
import { spacing } from '../theme';

const normalize = (text = '') =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export default function SearchPage({ navigation }) {
  const [all, setAll] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const lists = await Promise.all([getNowPlaying(), getUpcoming(), getTopRated()]);
      // Una película puede venir en varias listas: se deja una sola vez.
      const unique = new Map(lists.flat().map((m) => [m.id, m]));
      setAll([...unique.values()]);
    } catch (e) {
      setError(getErrorMessage(e));
    }
  }, []);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const term = normalize(query);
  const results = useMemo(
    () => (term ? all.filter((m) => normalize(m.title).includes(term)) : all),
    [all, term]
  );

  const emptyText = error
    ? 'Desliza hacia abajo para reintentar'
    : term
      ? `No se encontraron películas para "${query.trim()}"`
      : 'No hay películas disponibles';

  return (
    <ScreenTemplate title="Buscar" scroll={false}>
      <View style={{ paddingHorizontal: spacing.md, gap: spacing.sm }}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
        <ErrorMessage message={error} />
        {!loading && !error && term !== '' && (
          <AppText variant="caption" muted>
            {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
          </AppText>
        )}
      </View>
      {loading ? (
        <Loader />
      ) : (
        <MovieGrid
          movies={results}
          emptyText={emptyText}
          refreshing={refreshing}
          onRefresh={onRefresh}
          onPressMovie={(m) => navigation.navigate('Detail', { id: m.id, title: m.title })}
        />
      )}
    </ScreenTemplate>
  );
}
