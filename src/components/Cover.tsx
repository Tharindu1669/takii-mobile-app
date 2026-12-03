import React from 'react';
import { View, ViewStyle } from 'react-native';
import { colors } from '@/theme';
import type { CoverVariant } from '@/data';

/**
 * Geometric placeholder covers from the design.
 * They stand in for real covers from the API (cover.webp, thumb.webp).
 */
export function Cover({ variant, size, radius = 10, style }: { variant: CoverVariant; size: number; radius?: number; style?: ViewStyle }) {
  const base: ViewStyle = { width: size, height: size, borderRadius: radius, overflow: 'hidden' };
  const pct = (n: number) => (n / 100) * size;
  switch (variant) {
    case 'bars':
      return (
        <View style={[base, { backgroundColor: colors.lime }, style]}>
          <View style={{ position: 'absolute', left: pct(14), right: pct(14), bottom: pct(18), height: pct(46), flexDirection: 'row', alignItems: 'flex-end', gap: pct(6) }}>
            {[40, 100, 65, 82].map((h, i) => (
              <View key={i} style={{ flex: 1, height: `${h}%`, backgroundColor: colors.ink }} />
            ))}
          </View>
        </View>
      );
    case 'stripes':
      return (
        <View style={[base, { backgroundColor: colors.graphite2 }, style]}>
          <View style={{ position: 'absolute', left: 0, right: 0, top: pct(30), height: pct(12), backgroundColor: colors.paper }} />
          <View style={{ position: 'absolute', left: 0, right: 0, top: pct(52), height: pct(12), backgroundColor: colors.smoke }} />
          <View style={{ position: 'absolute', right: pct(14), top: pct(14), width: pct(22), height: pct(22), borderRadius: size, backgroundColor: colors.lime }} />
        </View>
      );
    case 'moss':
      return (
        <View style={[base, { backgroundColor: colors.moss }, style]}>
          <View style={{ position: 'absolute', width: pct(70), height: pct(70), left: -pct(10), bottom: -pct(10), borderRadius: size, backgroundColor: colors.ink }} />
          <View style={{ position: 'absolute', width: pct(34), height: pct(34), right: pct(12), top: pct(12), borderRadius: size, borderWidth: Math.max(2, size / 15), borderColor: colors.ink }} />
        </View>
      );
    case 'ring':
    default:
      return (
        <View style={[base, { backgroundColor: colors.line }, style]}>
          <View style={{ position: 'absolute', width: pct(62), height: pct(62), left: pct(19), top: pct(19), borderRadius: size, backgroundColor: colors.lime }} />
          <View style={{ position: 'absolute', width: pct(20), height: pct(20), left: pct(40), top: pct(40), borderRadius: size, backgroundColor: colors.line }} />
        </View>
      );
  }
}
