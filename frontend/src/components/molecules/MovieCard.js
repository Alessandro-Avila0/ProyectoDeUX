import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Poster, Rating } from '../atoms';
import { colors, radius, spacing } from '../../theme';

// onRemove es opcional: si se pasa, aparece un botón ✕ sobre el póster (lo usa Favoritos).
export default function MovieCard({ movie, onPress, onRemove, width = 120 }) {
  return (
    <Pressable onPress={() => onPress?.(movie)} style={{ width, gap: spacing.xs }}>
      <View>
        <Poster path={movie.poster_path} width={width} />
        {onRemove && (
          <Pressable
            onPress={() => onRemove(movie)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Quitar ${movie.title} de favoritos`}
            style={({ pressed }) => [styles.remove, pressed && { opacity: 0.7 }]}
          >
            <AppText variant="caption" style={styles.removeLabel}>✕</AppText>
          </Pressable>
        )}
      </View>
      <View>
        <AppText variant="caption" numberOfLines={1}>{movie.title}</AppText>
        {movie.vote_average != null && <Rating value={movie.vote_average} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  remove: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 26,
    height: 26,
    borderRadius: radius.round,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeLabel: { fontWeight: '700' },
});
