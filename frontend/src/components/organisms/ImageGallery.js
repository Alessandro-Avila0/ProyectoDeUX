import { FlatList, Image } from 'react-native';
import { AppText } from '../atoms';
import { colors, radius, spacing, TMDB_IMAGE_URL } from '../../theme';

const IMAGE_URL = TMDB_IMAGE_URL.replace('w500', 'w780');
const HEIGHT = 150;

// geleria horizontal con las imágenes de la película 
export default function ImageGallery({ images = [] }) {
  if (images.length === 0) {
    return (
      <AppText muted style={{ paddingHorizontal: spacing.md }}>
        Esta película no tiene imágenes disponibles.
      </AppText>
    );
  }

  return (
    <FlatList
      horizontal
      data={images}
      keyExtractor={(image, index) => `${image.file_path}-${index}`}
      renderItem={({ item }) => (
        <Image
          source={{ uri: `${IMAGE_URL}${item.file_path}` }}
          style={{
            height: HEIGHT,
            width: HEIGHT * (item.aspect_ratio || 16 / 9),
            borderRadius: radius.md,
            backgroundColor: colors.surfaceAlt,
          }}
        />
      )}
      contentContainerStyle={{ paddingHorizontal: spacing.md, gap: spacing.sm }}
      showsHorizontalScrollIndicator={false}
    />
  );
}