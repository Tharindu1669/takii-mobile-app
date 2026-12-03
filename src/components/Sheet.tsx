import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, PanResponder, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { IconButton, Title, Kicker } from './ui';

/**
 * Bottom sheet, iOS style: grab handle, rounded top 28, dimmed backdrop.
 * Each sheet is its own route (presentation: transparentModal), so the
 * Android system back button closes it first, as the design asks.
 */

const SheetCtx = createContext<{ close: (after?: () => void) => void }>({ close: () => router.back() });
export const useSheet = () => useContext(SheetCtx);

export function Sheet({
  children, height, contentStyle, title, kicker, subtitle, titleRight,
}: {
  children: React.ReactNode;
  /** Fixed height (design values: 560–724). Omit to size to content. */
  height?: number;
  contentStyle?: StyleProp<ViewStyle>;
  title?: React.ReactNode;
  kicker?: string;
  subtitle?: React.ReactNode;
  titleRight?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const screenH = Dimensions.get('window').height;
  const maxH = screenH - insets.top - 24;
  const h = height ? Math.min(height, maxH) : undefined;
  const y = useRef(new Animated.Value(h ?? screenH)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const closing = useRef(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.timing(y, { toValue: 0, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [fade, y]);

  const close = useCallback(
    (after?: () => void) => {
      if (closing.current) return;
      closing.current = true;
      Animated.parallel([
        Animated.timing(fade, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(y, { toValue: h ?? screenH, duration: 220, easing: Easing.in(Easing.cubic), useNativeDriver: true }),
      ]).start(() => {
        if (router.canGoBack()) router.back();
        else router.replace('/');
        after?.();
      });
    },
    [fade, y, h, screenH],
  );

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderMove: (_, g) => y.setValue(Math.max(0, g.dy)),
      onPanResponderRelease: (_, g) => {
        if (g.dy > 120 || g.vy > 1.2) close();
        else Animated.spring(y, { toValue: 0, useNativeDriver: true, bounciness: 4 }).start();
      },
    }),
  ).current;

  return (
    <SheetCtx.Provider value={{ close }}>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: colors.scrim, opacity: fade }}>
          <Pressable accessibilityRole="button" accessibilityLabel="Close" style={{ flex: 1 }} onPress={() => close()} />
        </Animated.View>
        <Animated.View
          accessibilityViewIsModal
          style={[
            {
              height: h, maxHeight: maxH, backgroundColor: colors.graphite, borderTopLeftRadius: 28, borderTopRightRadius: 28,
              paddingTop: 8, paddingBottom: Math.max(insets.bottom, 16), transform: [{ translateY: y }],
            },
          ]}
        >
          <View {...pan.panHandlers} style={{ paddingBottom: 4 }}>
            <View style={{ alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: colors.dim }} />
            {title !== undefined ? (
              <View style={{ marginTop: 13, paddingLeft: 24, paddingRight: 18, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <View style={{ flex: 1, gap: 2 }}>
                  {kicker ? <Kicker>{kicker}</Kicker> : null}
                  {typeof title === 'string' ? <Title>{title}</Title> : title}
                  {subtitle}
                </View>
                {titleRight}
                <IconButton icon="close" label="Close" color={colors.smoke} onPress={() => close()} />
              </View>
            ) : null}
          </View>
          <View style={[{ flexShrink: 1, flexGrow: h ? 1 : 0 }, contentStyle]}>{children}</View>
        </Animated.View>
      </View>
    </SheetCtx.Provider>
  );
}
