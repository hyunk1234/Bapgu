import { Stack } from 'expo-router';

import { useColors } from '@/constants/theme';

export default function RootLayout() {
  const colors = useColors();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
        headerBackTitle: '뒤로',
      }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="gathering/[id]" options={{ title: '모임 상세' }} />
      <Stack.Screen name="chat/[id]" options={{ title: '채팅' }} />
    </Stack>
  );
}
