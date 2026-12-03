import React from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ModeSwitch, MODES, Mode } from '@/components/ModeSwitch';
import { colors } from '@/theme';

const ROUTES: Record<Mode, string> = { Listen: 'index', Create: 'create', Refine: 'refine' };

/** Listen · Create · Refine. The mode switch replaces a classic tab bar. */
export default function ModesLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.ink }, animation: 'fade' }}
      tabBar={({ state, navigateToTab }) => {
        const name = state.routes[state.index]?.name;
        const current = MODES.find((m) => ROUTES[m] === name) ?? 'Listen';
        const keyOf = (m: Mode) => state.routes.find((r) => r.name === ROUTES[m])?.key;
        return (
          <View style={{ backgroundColor: colors.ink, paddingHorizontal: 16, paddingTop: 8, paddingBottom: Math.max(insets.bottom, 12) }}>
            <ModeSwitch value={current} onChange={(m) => {
              const k = keyOf(m);
              if (k) navigateToTab(k);
            }} />
          </View>
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Listen' }} />
      <Tabs.Screen name="create" options={{ title: 'Create' }} />
      <Tabs.Screen name="refine" options={{ title: 'Refine' }} />
    </Tabs>
  );
}
