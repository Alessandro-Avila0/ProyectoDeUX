import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../atoms';
import { colors, spacing } from '../../theme';

export default function ScreenTemplate({ title, scroll = true, children, edges = ['top'] }) {
  const Container = scroll ? ScrollView : View;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={edges}>
      {title && <AppText variant="title" style={{ padding: spacing.md }}>{title}</AppText>}
      <Container style={{ flex: 1 }} contentContainerStyle={scroll ? { paddingBottom: spacing.xl } : undefined}>
        {children}
      </Container>
    </SafeAreaView>
  );
}
