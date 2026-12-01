import { Stack, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Radius, Spacing, useColors } from '@/constants/theme';
import { getGathering, ME_ID, MESSAGES, nickname } from '@/data/mock';
import { formatChatTime } from '@/lib/format';
import type { Message } from '@/lib/gathering';

export default function ChatRoomScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const gathering = getGathering(id);

  // Firestore 연결 후: gatherings/{id}/messages 를 onSnapshot으로 실시간 구독
  const [messages, setMessages] = useState<Message[]>(() => MESSAGES[id ?? ''] ?? []);
  const [text, setText] = useState('');

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), senderId: ME_ID, text: trimmed, sentAt: new Date() },
    ]);
    setText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}>
      <Stack.Screen
        options={{
          title: gathering
            ? `${gathering.foodName} (${gathering.participantIds.length})`
            : '채팅',
        }}
      />

      <FlatList
        style={styles.flex}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={[styles.system, { color: colors.textSecondary }]}>
            모임 참가자끼리만 볼 수 있는 대화방이에요.{'\n'}만날 장소와 주문 방법을 정해 보세요.
          </Text>
        }
        renderItem={({ item }) => {
          const mine = item.senderId === ME_ID;
          return (
            <View style={[styles.messageRow, mine && styles.mineRow]}>
              {!mine && (
                <Text style={[styles.sender, { color: colors.textSecondary }]}>
                  {nickname(item.senderId)}
                </Text>
              )}
              <View style={[styles.bubbleRow, mine && styles.mineBubbleRow]}>
                <View
                  style={[
                    styles.bubble,
                    mine
                      ? { backgroundColor: colors.primary }
                      : { backgroundColor: colors.card, borderColor: colors.border, borderWidth: StyleSheet.hairlineWidth },
                  ]}>
                  <Text style={{ color: mine ? colors.onPrimary : colors.text, fontSize: 15 }}>
                    {item.text}
                  </Text>
                </View>
                <Text style={[styles.time, { color: colors.textSecondary }]}>
                  {formatChatTime(item.sentAt)}
                </Text>
              </View>
            </View>
          );
        }}
      />

      <View style={[styles.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="메시지 입력"
          placeholderTextColor={colors.textSecondary}
          onSubmitEditing={send}
          returnKeyType="send"
          style={[styles.input, { backgroundColor: colors.background, color: colors.text }]}
        />
        <Pressable
          onPress={send}
          disabled={!text.trim()}
          style={[styles.send, { backgroundColor: colors.primary, opacity: text.trim() ? 1 : 0.4 }]}>
          <SymbolView
            name={{ ios: 'paperplane.fill', android: 'send', web: 'send' }}
            size={18}
            tintColor={colors.onPrimary}
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  list: { padding: Spacing.lg, gap: Spacing.md },
  system: { textAlign: 'center', fontSize: 12, lineHeight: 18, marginBottom: Spacing.sm },
  messageRow: { alignItems: 'flex-start', gap: 4 },
  mineRow: { alignItems: 'flex-end' },
  sender: { fontSize: 12, marginLeft: Spacing.xs },
  bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.xs, maxWidth: '80%' },
  mineBubbleRow: { flexDirection: 'row-reverse' },
  bubble: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: Radius.lg, flexShrink: 1 },
  time: { fontSize: 11 },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.sm,
    paddingBottom: Spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  input: {
    flex: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    fontSize: 15,
  },
  send: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
