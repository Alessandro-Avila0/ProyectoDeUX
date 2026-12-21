import { useState } from 'react';
import { Image, Linking, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { AppText, Icon } from '../atoms';
import { colors, TMDB_IMAGE_URL } from '../../theme';

const BACKDROP_URL = TMDB_IMAGE_URL.replace('w500', 'w780');

// trailer de youtube a todo lo ancho
// Si no hay tráiler o youtube no deja verlo dentro de la app, muestra la imagen
// de fondo de la película con un btn para abrirlo en youtube
export default function TrailerPlayer({ videoKey, backdropPath }) {
  const { width } = useWindowDimensions();
  const height = Math.round((width * 9) / 16);
  const [failed, setFailed] = useState(false);

  if (videoKey && !failed) {
    return (
      <View style={{ height, backgroundColor: '#000' }}>
        <YoutubePlayer height={height} width={width} videoId={videoKey} onError={() => setFailed(true)} />
      </View>
    );
  }

  return (
    <View style={{ height, backgroundColor: colors.surfaceAlt }}>
      {backdropPath && (
        <Image source={{ uri: `${BACKDROP_URL}${backdropPath}` }} style={StyleSheet.absoluteFill} />
      )}
      {videoKey ? (
        <Pressable
          onPress={() => Linking.openURL(`https://www.youtube.com/watch?v=${videoKey}`)}
          accessibilityRole="button"
          style={styles.overlay}
        >
          <Icon name="logo-youtube" size={44} color={colors.text} />
          <AppText variant="caption">Ver tráiler en YouTube</AppText>
        </Pressable>
      ) : (
        <View style={styles.overlay}>
          <AppText variant="caption">Tráiler no disponible</AppText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
});