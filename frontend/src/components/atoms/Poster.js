import { Image, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors, radius, TMDB_IMAGE_URL } from '../../theme';

export default function Poster({ path, width = 120, style }) {
  const size = { width, height: width * 1.5 };
  if (!path) {
    return (
      <View style={[styles.placeholder, size, style]}>
        <AppText variant="caption" muted>Sin imagen</AppText>
      </View>
    );
  }
  return <Image source={{ uri: `${TMDB_IMAGE_URL}${path}` }} style={[styles.image, size, style]} />;
}

const styles = StyleSheet.create({
  image: { borderRadius: radius.md, backgroundColor: colors.surfaceAlt },
  placeholder: {
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
