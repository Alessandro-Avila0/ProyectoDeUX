import { View } from 'react-native';
import { AppText, Icon } from '../atoms';
import { colors, radius, spacing } from '../../theme';

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// "2026-11-20" -> "20 nov 2026"
function formatDate(date) {
  if (!date) return null;
  const [year, month, day] = date.split('-');
  return `${Number(day)} ${MESES[Number(month) - 1]} ${year}`;
}

// 135 -> "2 h 15 min", 120 -> "2 h", 45 -> "45 min"
function formatRuntime(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

function MetaItem({ icon, text }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
      <Icon name={icon} size={16} color={colors.textMuted} />
      <AppText variant="caption" muted>{text}</AppText>
    </View>
  );
}

// fecha de estreno, duracion y generos de una película.
export default function MovieMeta({ releaseDate, runtime, genres = [] }) {
  const date = formatDate(releaseDate);
  const duration = formatRuntime(runtime);

  return (
    <View style={{ gap: spacing.sm }}>
      {date && <MetaItem icon="calendar-outline" text={date} />}
      {duration && <MetaItem icon="time-outline" text={duration} />}
      {genres.length > 0 && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
          {genres.map((genre) => (
            <View
              key={genre.id}
              style={{
                backgroundColor: colors.surfaceAlt,
                borderRadius: radius.round,
                paddingHorizontal: spacing.sm,
                paddingVertical: 2,
              }}
            >
              <AppText variant="caption">{genre.name}</AppText>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}