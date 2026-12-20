import { FlatList, RefreshControl } from 'react-native';
import { AppText } from '../atoms';
import { MovieCard } from '../molecules';
import { colors, spacing } from '../../theme';

// refreshing/onRefresh activan el pull-to-refresh; onRemoveMovie muestra el botón de quitar en cada tarjeta.
export default function MovieGrid({
  movies = [],
  onPressMovie,
  onRemoveMovie,
  refreshing = false,
  onRefresh,
  emptyText = 'No hay películas',
}) {
  return (
    <FlatList
      data={movies}
      numColumns={3}
      keyExtractor={(m) => String(m.id)}
      renderItem={({ item }) => (
        <MovieCard movie={item} onPress={onPressMovie} onRemove={onRemoveMovie} width={105} />
      )}
      columnWrapperStyle={{ gap: spacing.md }}
      contentContainerStyle={{ gap: spacing.md, padding: spacing.md, flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        ) : undefined
      }
      ListEmptyComponent={<AppText muted style={{ textAlign: 'center' }}>{emptyText}</AppText>}
    />
  );
}
