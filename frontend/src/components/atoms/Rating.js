import AppText from './AppText';
import { colors } from '../../theme';

export default function Rating({ value = 0, style }) {
  return (
    <AppText variant="caption" style={[{ color: colors.star, fontWeight: '600' }, style]}>
      ★ {Number(value).toFixed(1)}
    </AppText>
  );
}
