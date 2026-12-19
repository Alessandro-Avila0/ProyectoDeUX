import { AppText } from '../atoms';
import { colors } from '../../theme';

export default function ErrorMessage({ message }) {
  if (!message) return null;
  return <AppText variant="caption" style={{ color: colors.error }}>{message}</AppText>;
}
