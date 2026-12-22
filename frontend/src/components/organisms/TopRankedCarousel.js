import { FlatList, View } from 'react-native';
import { AppText } from '../atoms';
import { RankedCard } from '../molecules';
import { spacing } from '../../theme';

// Carrusel horizontal con ranking numerado (1, 2, 3...)
export default function TopRankedCarousel({ title, movies = [], onPressMovie }) {
  return (
    <View style={{ gap: spacing.sm }}>
      <AppText variant="subtitle" style={{ paddingHorizontal: spacing.md }}>{title}</AppText>
      <FlatList
        horizontal
        data={movies}
        keyExtractor={(movie) => String(movie.id)}
        renderItem={({ item, index }) => <RankedCard movie={item} rank={index + 1} onPress={onPressMovie} />}
        contentContainerStyle={{ paddingHorizontal: spacing.md, gap: spacing.sm }}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}