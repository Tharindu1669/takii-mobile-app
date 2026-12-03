import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Jost_400Regular } from '@expo-google-fonts/jost/400Regular';
import { Jost_500Medium } from '@expo-google-fonts/jost/500Medium';
import { Jost_600SemiBold } from '@expo-google-fonts/jost/600SemiBold';
import { JetBrainsMono_400Regular } from '@expo-google-fonts/jetbrains-mono/400Regular';
import { AppStateProvider } from '@/state/AppState';
import { Toast } from '@/components/Toast';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

const sheet = { presentation: 'transparentModal' as const, animation: 'none' as const, contentStyle: { backgroundColor: 'transparent' } };

export default function RootLayout() {
  const [loaded] = useFonts({ Inter_700Bold, Jost_400Regular, Jost_500Medium, Jost_600SemiBold, JetBrainsMono_400Regular });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync().catch(() => {});
  }, [loaded]);

  if (!loaded) return <View style={{ flex: 1, backgroundColor: colors.ink }} />;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.ink }}>
      <SafeAreaProvider>
        <AppStateProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.ink }, animation: 'slide_from_right' }}>
            <Stack.Screen name="(modes)" />
            <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
            <Stack.Screen name="player" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
            <Stack.Screen name="lyrics" options={{ presentation: 'fullScreenModal', animation: 'fade' }} />
            <Stack.Screen name="search" options={{ animation: 'fade' }} />
            <Stack.Screen name="songwriter" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="compare" />
            <Stack.Screen name="sheets/comments" options={sheet} />
            <Stack.Screen name="sheets/versions" options={sheet} />
            <Stack.Screen name="sheets/playlists" options={sheet} />
            <Stack.Screen name="sheets/add-to-playlist" options={sheet} />
            <Stack.Screen name="sheets/more" options={sheet} />
            <Stack.Screen name="sheets/about" options={sheet} />
            <Stack.Screen name="sheets/agent" options={sheet} />
            <Stack.Screen name="sheets/instrument" options={sheet} />
          </Stack>
          <Toast />
        </AppStateProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
