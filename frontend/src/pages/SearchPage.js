// Responsable: Juan.
// El enunciado permite filtrar sobre las películas ya cargadas, sin volver a llamar al backend.
import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { SearchBar } from '../components/molecules';
import { MovieGrid } from '../components/organisms';
import { ScreenTemplate } from '../components/templates';
import { getNowPlaying, getTopRated, getUpcoming } from '../services/movieService';
import { spacing } from '../theme';

export default function SearchPage({ navigation }) {
  const [all, setAll] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    Promise.all([getNowPlaying(), getUpcoming(), getTopRated()]).then((lists) => {
      const unique = new Map(lists.flat().map((m) => [m.id, m]));
      setAll([...unique.values()]);
    });
  }, []);

  const results = useMemo(
    () => all.filter((m) => m.title.toLowerCase().includes(query.trim().toLowerCase())),
    [all, query]
  );

  return (
    <ScreenTemplate title="Buscar" scroll={false}>
      <View style={{ paddingHorizontal: spacing.md }}>
        <SearchBar value={query} onChangeText={setQuery} />
      </View>
      <MovieGrid
        movies={results}
        emptyText="No se encontraron películas"
        onPressMovie={(m) => navigation.navigate('Detail', { id: m.id, title: m.title })}
      />
    </ScreenTemplate>
  );
}
