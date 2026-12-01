import { Link, useLocalSearchParams } from 'expo-router';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/components/status-badge';
import { Radius, Spacing, useColors } from '@/constants/theme';
import { getGathering, ME_ID, MY_LOCATION, nickname } from '@/data/mock';
import { formatMeetTime } from '@/lib/format';
import { getCategory, getStatus, type Gathering } from '@/lib/gathering';
import { distanceInMeters, formatDistance } from '@/lib/geo';

export default function GatheringDetailScreen() {
  const colors = useColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const original = getGathering(id);

  // 참가·나가기·취소는 Firestore 트랜잭션으로 바꿀 부분. 지금은 화면 안에서만 상태 변경.
  const [gathering, setGathering] = useState<Gathering | undefined>(original);
  const [reported, setReported] = useState(false);

  if (!gathering) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.textSecondary }}>모임을 찾을 수 없어요.</Text>
      </View>
    );
  }

  const category = getCategory(gathering.foodCategory);
  const status = getStatus(gathering);
  const isHost = gathering.hostId === ME_ID;
  const joined = gathering.participantIds.includes(ME_ID);
  const distance = distanceInMeters(MY_LOCATION, gathering.location);

  const join = () =>
    setGathering({ ...gathering, participantIds: [...gathering.participantIds, ME_ID] });
  const leave = () =>
    setGathering({
      ...gathering,
      participantIds: gathering.participantIds.filter((p) => p !== ME_ID),
    });
  const cancel = () => setGathering({ ...gathering, status: 'closed' });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.emoji}>{category.emoji}</Text>
        <View style={styles.headerText}>
          <View style={styles.titleRow}>
            <Text style={[styles.category, { color: colors.primary }]}>{category.label}</Text>
            <StatusBadge status={status} />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{gathering.foodName}</Text>
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <InfoRow
          icon={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
          text={`${gathering.placeName} (${formatDistance(distance)})`}
        />
        <InfoRow
          icon={{ ios: 'clock', android: 'schedule', web: 'schedule' }}
          text={formatMeetTime(gathering.meetAt)}
        />
        <InfoRow
          icon={{ ios: 'person.2', android: 'group', web: 'group' }}
          text={`${gathering.participantIds.length}/${gathering.capacity}명 · 방장 ${nickname(gathering.hostId)}`}
        />
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>참가자</Text>
        <View style={styles.people}>
          {gathering.participantIds.map((uid) => (
            <View key={uid} style={[styles.person, { backgroundColor: colors.primarySoft }]}>
              <Text style={[styles.personText, { color: colors.primary }]}>
                {nickname(uid)}
                {uid === gathering.hostId ? ' 👑' : ''}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={[styles.safety, { backgroundColor: colors.primarySoft }]}>
        <Text style={[styles.safetyText, { color: colors.text }]}>
          🔒 처음 만나는 사람이에요. 사람이 많은 공개된 장소에서 만나고, 정확한 주소는 공유하지
          마세요.
        </Text>
      </View>

      {/* 하단 버튼: 상태와 내 역할에 따라 달라짐 */}
      <View style={styles.actions}>
        {status === 'closed' ? (
          <PrimaryButton label="종료된 모임이에요" disabled />
        ) : isHost ? (
          <>
            <ChatButton id={gathering.id} />
            <SecondaryButton label="모임 취소하기" onPress={cancel} />
          </>
        ) : joined ? (
          <>
            <ChatButton id={gathering.id} />
            <SecondaryButton label="모임 나가기" onPress={leave} />
          </>
        ) : status === 'full' ? (
          <PrimaryButton label="모집이 완료됐어요" disabled />
        ) : (
          <PrimaryButton label="참가하기" onPress={join} />
        )}
      </View>

      {!isHost && (
        <Pressable onPress={() => setReported(true)} disabled={reported} style={styles.report}>
          <Text style={[styles.reportText, { color: colors.textSecondary }]}>
            {reported
              ? '신고가 접수됐어요. (Firestore 연결 후 reports에 저장)'
              : '🚩 이 모임 신고하기'}
          </Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

function InfoRow({ icon, text }: { icon: SymbolViewProps['name']; text: string }) {
  const colors = useColors();
  return (
    <View style={styles.infoRow}>
      <SymbolView name={icon} size={18} tintColor={colors.primary} />
      <Text style={[styles.infoText, { color: colors.text }]}>{text}</Text>
    </View>
  );
}

function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.primary, opacity: disabled ? 0.4 : pressed ? 0.8 : 1 },
      ]}>
      <Text style={[styles.buttonText, { color: colors.onPrimary }]}>{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
        pressed && { opacity: 0.8 },
      ]}>
      <Text style={[styles.buttonText, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

function ChatButton({ id }: { id: string }) {
  const colors = useColors();
  return (
    <Link href={{ pathname: '/chat/[id]', params: { id } }} asChild>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
        ]}>
        <Text style={[styles.buttonText, { color: colors.onPrimary }]}>💬 채팅방 가기</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, gap: Spacing.xl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg },
  emoji: { fontSize: 48 },
  headerText: { flex: 1, gap: Spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  category: { fontSize: 14, fontWeight: '700' },
  title: { fontSize: 22, fontWeight: '800' },
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  infoText: { flex: 1, fontSize: 16 },
  section: { gap: Spacing.sm },
  sectionTitle: { fontSize: 14, fontWeight: '700' },
  people: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  person: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, borderRadius: Radius.pill },
  personText: { fontSize: 14, fontWeight: '600' },
  safety: { padding: Spacing.md, borderRadius: Radius.md },
  safetyText: { fontSize: 13, lineHeight: 20 },
  actions: { gap: Spacing.sm },
  button: { borderRadius: Radius.md, paddingVertical: Spacing.lg, alignItems: 'center' },
  buttonText: { fontSize: 16, fontWeight: '700' },
  report: { alignItems: 'center', paddingVertical: Spacing.sm },
  reportText: { fontSize: 13, textDecorationLine: 'underline' },
});
