import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/components/status-badge';
import { Radius, Spacing, useColors } from '@/constants/theme';
import { GATHERINGS, ME_ID, nickname } from '@/data/mock';
import { formatMeetTime } from '@/lib/format';
import { getCategory, getStatus } from '@/lib/gathering';

const MENU = ['닉네임 변경', '차단한 사용자', '로그아웃'];

export default function ProfileScreen() {
  const colors = useColors();
  const name = nickname(ME_ID);
  const mine = GATHERINGS.filter((g) => g.participantIds.includes(ME_ID));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.card, styles.profile, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}>
          <Text style={[styles.avatarText, { color: colors.primary }]}>{name.charAt(0)}</Text>
        </View>
        <View style={styles.profileText}>
          <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
          <Text style={[styles.sub, { color: colors.textSecondary }]}>
            참여한 모임 {mine.length}개
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>내가 참여한 모임</Text>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {mine.map((g, i) => (
            <Link key={g.id} href={{ pathname: '/gathering/[id]', params: { id: g.id } }} asChild>
              {/* Link asChild 안에서는 style 배열 대신 함수형 style을 써야 함 (배열이면 Expo Router가 에러) */}
              <Pressable
                style={({ pressed }) => [
                  styles.row,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
                  pressed && { opacity: 0.75 },
                ]}>
                <Text style={styles.rowEmoji}>{getCategory(g.foodCategory).emoji}</Text>
                <View style={styles.rowBody}>
                  <Text style={[styles.rowText, { color: colors.text }]} numberOfLines={1}>
                    {g.foodName}
                    {g.hostId === ME_ID ? ' · 방장' : ''}
                  </Text>
                  <Text style={[styles.sub, { color: colors.textSecondary }]}>
                    {formatMeetTime(g.meetAt)}
                  </Text>
                </View>
                <StatusBadge status={getStatus(g)} />
              </Pressable>
            </Link>
          ))}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {MENU.map((item, i) => (
          <View
            key={item}
            style={[
              styles.row,
              i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
            ]}>
            <Text style={[styles.rowText, styles.rowBody, { color: colors.text }]}>{item}</Text>
            <SymbolView
              name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
              size={14}
              tintColor={colors.textSecondary}
            />
          </View>
        ))}
      </View>

      <Text style={[styles.notice, { color: colors.textSecondary }]}>
        로그인·닉네임 설정은 Firebase Auth 연결 후 동작해요.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, gap: Spacing.xl },
  card: { borderWidth: StyleSheet.hairlineWidth, borderRadius: Radius.lg, overflow: 'hidden' },
  profile: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg, padding: Spacing.lg },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 22, fontWeight: '800' },
  profileText: { gap: Spacing.xs },
  name: { fontSize: 18, fontWeight: '700' },
  sub: { fontSize: 13 },
  section: { gap: Spacing.sm },
  sectionTitle: { fontSize: 14, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.lg },
  rowEmoji: { fontSize: 22 },
  rowBody: { flex: 1, gap: 2 },
  rowText: { fontSize: 16 },
  notice: { textAlign: 'center', fontSize: 13 },
});
