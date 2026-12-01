import { StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing, useColors } from '@/constants/theme';
import { STATUS_LABEL, type GatheringStatus } from '@/lib/gathering';

export function StatusBadge({ status }: { status: GatheringStatus }) {
  const colors = useColors();
  const active = status === 'recruiting';
  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: active ? colors.primarySoft : colors.border },
      ]}>
      <Text style={[styles.text, { color: active ? colors.primary : colors.textSecondary }]}>
        {STATUS_LABEL[status]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: Spacing.sm, paddingVertical: 2, borderRadius: Radius.pill },
  text: { fontSize: 12, fontWeight: '700' },
});
