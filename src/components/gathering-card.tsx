import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/components/status-badge';
import { Radius, Spacing, useColors } from '@/constants/theme';
import { formatMeetTime } from '@/lib/format';
import { getCategory, getStatus, type Gathering } from '@/lib/gathering';
import { formatDistance } from '@/lib/geo';

export function GatheringCard({ gathering, distance }: { gathering: Gathering; distance: number }) {
  const colors = useColors();
  const category = getCategory(gathering.foodCategory);

  return (
    <Link href={{ pathname: '/gathering/[id]', params: { id: gathering.id } }} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
          pressed && styles.pressed,
        ]}>
        <View style={[styles.emojiBox, { backgroundColor: colors.primarySoft }]}>
          <Text style={styles.emoji}>{category.emoji}</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {gathering.foodName}
            </Text>
            <StatusBadge status={getStatus(gathering)} />
          </View>
          <Text style={[styles.meta, { color: colors.textSecondary }]} numberOfLines={1}>
            {formatDistance(distance)} · {gathering.placeName}
          </Text>
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {formatMeetTime(gathering.meetAt)} ·{' '}
            <Text style={{ color: colors.primary, fontWeight: '700' }}>
              {gathering.participantIds.length}/{gathering.capacity}명
            </Text>
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  pressed: { opacity: 0.75 },
  emojiBox: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 28 },
  body: { flex: 1, gap: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  title: { flexShrink: 1, fontSize: 16, fontWeight: '700' },
  meta: { fontSize: 13 },
});
