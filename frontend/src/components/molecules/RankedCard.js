import { Pressable, StyleSheet } from 'react-native';
import { AppText, Poster } from '../atoms';
import { colors } from '../../theme';

const POSTER_WIDTH = 115;
const POSTER_HEIGHT = POSTER_WIDTH * 1.5;

// poster con un numero grande de ranking, topp 10
export default function RankedCard({ movie, rank, onPress }) {
  return (
    <Pressable
      onPress={() => onPress?.(movie)}
      accessibilityRole="button"
      accessibilityLabel={`Número ${rank}: ${movie.title}`}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.8 }]}
    >
      <Poster path={movie.poster_path} width={POSTER_WIDTH} style={styles.poster} />
      <AppText style={styles.rank}>{rank}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: POSTER_WIDTH + 40, height: POSTER_HEIGHT + 16 },
  poster: { position: 'absolute', top: 0, right: 0 },
  rank: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    fontSize: 80,
    fontWeight: '900',
    letterSpacing: -6,
    color: colors.primary,
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
});