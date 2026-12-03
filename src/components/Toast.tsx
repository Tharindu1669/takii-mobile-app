import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '@/theme';
import { useApp } from '@/state/AppState';

/** Toast with optional Undo (Design system · Shared parts). */
export function Toast() {
  const { toast, hideToast } = useApp();
  const insets = useSafeAreaInsets();
  const a = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(a, { toValue: toast ? 1 : 0, duration: 200, useNativeDriver: true }).start();
  }, [toast, a]);

  if (!toast) return null;
  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      style={{
        position: 'absolute', left: 16, right: 16, top: insets.top + 8, minHeight: 52, borderRadius: 26,
        backgroundColor: colors.paper, flexDirection: 'row', alignItems: 'center', paddingLeft: 20, paddingRight: 6, gap: 8,
        opacity: a, transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [-12, 0] }) }],
      }}
    >
      <Text style={{ flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.ink, paddingVertical: 8 }}>{toast.message}</Text>
      {toast.undo ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            toast.undo?.();
            hideToast();
          }}
          style={{ height: 44, paddingHorizontal: 14, justifyContent: 'center' }}
        >
          <Text style={{ fontFamily: fonts.semibold, fontSize: 14, color: colors.moss }}>Undo</Text>
        </Pressable>
      ) : null}
    </Animated.View>
  );
}
