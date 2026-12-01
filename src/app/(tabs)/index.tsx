import { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/components/chip';
import { GatheringCard } from '@/components/gathering-card';
import { Spacing, useColors } from '@/constants/theme';
import { GATHERINGS, MY_LOCATION } from '@/data/mock';
import {
  CATEGORIES,
  getStatus,
  RADIUS_OPTIONS,
  type CategoryKey,
  type RadiusMeters,
} from '@/lib/gathering';
import { distanceInMeters, formatRadius } from '@/lib/geo';

export default function NearbyScreen() {
  const colors = useColors();
  const [radius, setRadius] = useState<RadiusMeters>(1000);
  const [category, setCategory] = useState<CategoryKey | 'all'>('all');

  // 내 위치 기준 반경 안 + 종료되지 않은 모임을 가까운 순으로.
  // Firestore 연결 후에는 geofire-common의 geohash 쿼리로.
  const items = useMemo(
    () =>
      GATHERINGS.filter((g) => getStatus(g) !== 'closed')
        .filter((g) => category === 'all' || g.foodCategory === category)
        .map((g) => ({ gathering: g, distance: distanceInMeters(MY_LOCATION, g.location) }))
        .filter((item) => item.distance <= radius)
        .sort((a, b) => a.distance - b.distance),
    [radius, category],
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.gathering.id}
      renderItem={({ item }) => (
        <GatheringCard gathering={item.gathering} distance={item.distance} />
      )}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.headline, { color: colors.text }]}>
            혼자 먹기엔 많을 때, 근처 사람과 반씩 🍗
          </Text>

          <View style={styles.row}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>📍 내 위치에서</Text>
            {RADIUS_OPTIONS.map((r) => (
              <Chip key={r} label={formatRadius(r)} selected={r === radius} onPress={() => setRadius(r)} />
            ))}
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
            <Chip label="전체" selected={category === 'all'} onPress={() => setCategory('all')} />
            {CATEGORIES.map((c) => (
              <Chip
                key={c.key}
                label={`${c.emoji} ${c.label}`}
                selected={category === c.key}
                onPress={() => setCategory(c.key)}
              />
            ))}
          </ScrollView>
        </View>
      }
      ListEmptyComponent={
        <Text style={[styles.empty, { color: colors.textSecondary }]}>
          {formatRadius(radius)} 안에 열린 모임이 없어요.{'\n'}반경을 넓히거나 직접 모임을 만들어 보세요!
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: Spacing.lg, gap: Spacing.md },
  header: { gap: Spacing.md, marginBottom: Spacing.xs },
  headline: { fontSize: 20, fontWeight: '800' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  label: { fontSize: 14, fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: Spacing.xxl, lineHeight: 22 },
});
