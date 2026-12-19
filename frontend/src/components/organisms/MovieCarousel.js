import { FlatList, View } from 'react-native';
import { AppText } from '../atoms';
import { MovieCard } from '../molecules';
import { spacing } from '../../theme';

export default function MovieCarousel({ title, movies = [], onPressMovie }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="subtitle" style={{ paddingHorizontal: spacing.md }}>{title}</AppText>
      <FlatList
        horizontal
        data={movies}
        keyExtractor={(m) => String(m.id)}
        renderItem={({ item }) => <MovieCard movie={item} onPress={onPressMovie} />}
        contentContainerStyle={{ paddingHorizontal: spacing.md, gap: spacing.md }}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}
