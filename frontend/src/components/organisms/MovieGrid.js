import { FlatList } from 'react-native';
import { AppText } from '../atoms';
import { MovieCard } from '../molecules';
import { spacing } from '../../theme';

export default function MovieGrid({ movies = [], onPressMovie, emptyText = 'No hay películas' }) {
  return (
    <FlatList
      data={movies}
      numColumns={3}
      keyExtractor={(m) => String(m.id)}
      renderItem={({ item }) => <MovieCard movie={item} onPress={onPressMovie} width={105} />}
      columnWrapperStyle={{ gap: spacing.md }}
      contentContainerStyle={{ gap: spacing.md, padding: spacing.md }}
      ListEmptyComponent={<AppText muted style={{ textAlign: 'center' }}>{emptyText}</AppText>}
    />
  );
}
