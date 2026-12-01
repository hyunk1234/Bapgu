import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Chip } from '@/components/chip';
import { Radius, Spacing, useColors } from '@/constants/theme';
import {
  CATEGORIES,
  MAX_CAPACITY,
  MIN_CAPACITY,
  RADIUS_OPTIONS,
  type CategoryKey,
  type RadiusMeters,
} from '@/lib/gathering';
import { formatRadius } from '@/lib/geo';

export default function CreateScreen() {
  const colors = useColors();
  const [category, setCategory] = useState<CategoryKey | null>(null);
  const [foodName, setFoodName] = useState('');
  const [capacity, setCapacity] = useState(3);
  const [radius, setRadius] = useState<RadiusMeters>(1000);
  const [placeName, setPlaceName] = useState('');
  const [meetTime, setMeetTime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canSubmit = category !== null && placeName.trim() !== '' && meetTime.trim() !== '';
  const inputStyle = [
    styles.input,
    { backgroundColor: colors.card, borderColor: colors.border, color: colors.text },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Field label="무엇을 나눠 먹을까요?">
        <View style={styles.grid}>
          {CATEGORIES.map((c) => {
            const selected = category === c.key;
            return (
              <Pressable
                key={c.key}
                onPress={() => setCategory(c.key)}
                style={[
                  styles.categoryButton,
                  {
                    backgroundColor: selected ? colors.primarySoft : colors.card,
                    borderColor: selected ? colors.primary : colors.border,
                  },
                ]}>
                <Text style={styles.categoryEmoji}>{c.emoji}</Text>
                <Text style={[styles.categoryLabel, { color: selected ? colors.primary : colors.text }]}>
                  {c.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <TextInput
          value={foodName}
          onChangeText={setFoodName}
          placeholder="음식 이름 직접 입력 (예: 반반치킨 한 마리)"
          placeholderTextColor={colors.textSecondary}
          style={inputStyle}
        />
      </Field>

      <Field label={`몇 명이서 먹을까요? (나 포함 ${MIN_CAPACITY}~${MAX_CAPACITY}명)`}>
        <View style={[styles.stepper, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <StepButton label="−" onPress={() => setCapacity((c) => Math.max(MIN_CAPACITY, c - 1))} />
          <Text style={[styles.stepValue, { color: colors.text }]}>{capacity}명</Text>
          <StepButton label="+" onPress={() => setCapacity((c) => Math.min(MAX_CAPACITY, c + 1))} />
        </View>
      </Field>

      <Field label="얼마나 가까운 사람까지 모을까요?">
        <View style={styles.row}>
          {RADIUS_OPTIONS.map((r) => (
            <Chip key={r} label={formatRadius(r)} selected={r === radius} onPress={() => setRadius(r)} />
          ))}
        </View>
      </Field>

      <Field label="어디서 만날까요?">
        <View style={[styles.mapPlaceholder, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <SymbolView
            name={{ ios: 'map', android: 'map', web: 'map' }}
            size={28}
            tintColor={colors.textSecondary}
          />
          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            지도에서 핀 찍기 (react-native-maps 연결 예정)
          </Text>
        </View>
        <TextInput
          value={placeName}
          onChangeText={setPlaceName}
          placeholder="장소 이름 (예: 기숙사 A동 1층 로비)"
          placeholderTextColor={colors.textSecondary}
          style={inputStyle}
        />
        <Text style={[styles.hint, { color: colors.textSecondary }]}>
          🔒 사람이 많은 공개된 장소에서 만나는 걸 권장해요.
        </Text>
      </Field>

      <Field label="언제 만날까요?">
        <TextInput
          value={meetTime}
          onChangeText={setMeetTime}
          placeholder="예: 오늘 21:00 (시간 선택기는 추후 추가)"
          placeholderTextColor={colors.textSecondary}
          style={inputStyle}
        />
      </Field>

      <Pressable
        disabled={!canSubmit}
        onPress={() => setSubmitted(true)}
        style={({ pressed }) => [
          styles.submit,
          { backgroundColor: colors.primary, opacity: !canSubmit ? 0.4 : pressed ? 0.8 : 1 },
        ]}>
        <Text style={[styles.submitText, { color: colors.onPrimary }]}>밥구 모임 만들기</Text>
      </Pressable>

      {submitted && (
        <Text style={[styles.notice, { color: colors.textSecondary }]}>
          저장은 Firestore 연결 후 동작해요. 지금은 화면만 확인할 수 있어요.
        </Text>
      )}
    </ScrollView>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  const colors = useColors();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      {children}
    </View>
  );
}

function StepButton({ label, onPress }: { label: string; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={[styles.stepButton, { backgroundColor: colors.primarySoft }]}>
      <Text style={[styles.stepButtonText, { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.lg, gap: Spacing.xl },
  field: { gap: Spacing.sm },
  label: { fontSize: 15, fontWeight: '700' },
  row: { flexDirection: 'row', gap: Spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  categoryButton: {
    width: '31.5%',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  categoryEmoji: { fontSize: 26 },
  categoryLabel: { fontSize: 13, fontWeight: '600' },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: 16,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.md,
    padding: Spacing.sm,
  },
  stepButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: { fontSize: 20, fontWeight: '700' },
  stepValue: { fontSize: 17, fontWeight: '700' },
  mapPlaceholder: {
    height: 120,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  hint: { fontSize: 13 },
  submit: { borderRadius: Radius.md, paddingVertical: Spacing.lg, alignItems: 'center' },
  submitText: { fontSize: 16, fontWeight: '700' },
  notice: { textAlign: 'center', fontSize: 13 },
});
