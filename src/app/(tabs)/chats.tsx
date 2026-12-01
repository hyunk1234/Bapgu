import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { Radius, Spacing, useColors } from '@/constants/theme';
import { GATHERINGS, ME_ID, MESSAGES, nickname } from '@/data/mock';
import { formatChatTime } from '@/lib/format';
import { getCategory, getStatus } from '@/lib/gathering';

export default function ChatsScreen() {
  const colors = useColors();
  // 내가 참가한 모임 = 채팅방 (참가자끼리만 대화)
  const rooms = GATHERINGS.filter(
    (g) => g.participantIds.includes(ME_ID) && getStatus(g) !== 'closed',
  );

  return (
    <FlatList
      data={rooms}
      keyExtractor={(g) => g.id}
      contentContainerStyle={styles.list}
      renderItem={({ item: g }) => {
        const last = MESSAGES[g.id]?.at(-1);
        return (
          <Link href={{ pathname: '/chat/[id]', params: { id: g.id } }} asChild>
            <Pressable
              style={({ pressed }) => [
                styles.room,
                { backgroundColor: colors.card, borderColor: colors.border },
                pressed && { opacity: 0.75 },
              ]}>
              <View style={[styles.emojiBox, { backgroundColor: colors.primarySoft }]}>
                <Text style={styles.emoji}>{getCategory(g.foodCategory).emoji}</Text>
              </View>
              <View style={styles.body}>
                <View style={styles.titleRow}>
                  <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                    {g.foodName}
                  </Text>
                  <Text style={[styles.count, { color: colors.textSecondary }]}>
                    {g.participantIds.length}
                  </Text>
                  {last && (
                    <Text style={[styles.time, { color: colors.textSecondary }]}>
                      {formatChatTime(last.sentAt)}
                    </Text>
                  )}
                </View>
                <Text style={[styles.preview, { color: colors.textSecondary }]} numberOfLines={1}>
                  {last ? `${nickname(last.senderId)}: ${last.text}` : '아직 대화가 없어요. 먼저 인사해 보세요!'}
                </Text>
              </View>
            </Pressable>
          </Link>
        );
      }}
      ListEmptyComponent={
        <Text style={[styles.empty, { color: colors.textSecondary }]}>
          참가한 모임이 없어요.{'\n'}모임에 참가하면 여기에서 대화할 수 있어요.
        </Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: Spacing.lg, gap: Spacing.sm },
  room: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
  },
  emojiBox: {
    width: 48,
    height: 48,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 24 },
  body: { flex: 1, gap: 4 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  title: { flexShrink: 1, fontSize: 16, fontWeight: '700' },
  count: { fontSize: 13 },
  time: { marginLeft: 'auto', fontSize: 12 },
  preview: { fontSize: 14 },
  empty: { textAlign: 'center', marginTop: Spacing.xxl, lineHeight: 22 },
});
