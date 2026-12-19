import { Pressable, View } from 'react-native';
import { AppText, Poster, Rating } from '../atoms';
import { spacing } from '../../theme';

export default function MovieCard({ movie, onPress, width = 120 }) {
  return (
    <Pressable onPress={() => onPress?.(movie)} style={{ width, gap: spacing.xs }}>
      <Poster path={movie.poster_path} width={width} />
      <View>
        <AppText variant="caption" numberOfLines={1}>{movie.title}</AppText>
        <Rating value={movie.vote_average} />
      </View>
    </Pressable>
  );
}
