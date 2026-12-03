import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextProps, TextStyle, View, ViewStyle } from 'react-native';
import { colors, fonts, tap } from '@/theme';
import { Icon, IconName } from './Icon';

/* ---------- Type scale (Design system · Type) ---------- */

type TP = TextProps & { color?: string; style?: StyleProp<TextStyle> };

const make = (base: TextStyle) =>
  function T({ color, style, ...rest }: TP) {
    return <Text {...rest} style={[base, color ? { color } : null, style]} />;
  };

/** Inter Bold 40/44, -0.04em — screen titles ("Listen", "Create"). */
export const Display = make({ fontFamily: fonts.display, fontSize: 40, lineHeight: 44, letterSpacing: -1.6, color: colors.paper });
/** Inter Bold 28/34 — player title, sheet titles. */
export const Title = make({ fontFamily: fonts.display, fontSize: 28, lineHeight: 34, letterSpacing: -0.84, color: colors.paper });
/** Inter Bold 21/28 — section headings. */
export const Heading = make({ fontFamily: fonts.display, fontSize: 21, lineHeight: 28, letterSpacing: -0.4, color: colors.paper });
/** Jost SemiBold 16/22 — track names. */
export const Label = make({ fontFamily: fonts.medium, fontSize: 16, lineHeight: 21, color: colors.paper });
/** Jost Regular 15/21. */
export const Body = make({ fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.paper });
/** Jost 13/18 in Smoke — meta. */
export const Caption = make({ fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.smoke });
/** JetBrains Mono 12/16 — times, counts. */
export const Mono = make({ fontFamily: fonts.mono, fontSize: 12, lineHeight: 16, color: colors.smoke });
/** Mono uppercase kicker, e.g. "NOW PLAYING · V3". */
export const Kicker = make({ fontFamily: fonts.mono, fontSize: 11, lineHeight: 14, letterSpacing: 1.1, textTransform: 'uppercase', color: colors.smoke });

/* ---------- Buttons ---------- */

export function IconButton({
  icon, label, onPress, color = colors.paper, size = tap, iconSize = 22, bg = 'transparent', style, disabled,
}: {
  icon: IconName; label: string; onPress?: () => void; color?: string; size?: number; iconSize?: number; bg?: string; style?: StyleProp<ViewStyle>; disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      hitSlop={size < tap ? (tap - size) / 2 : 0}
      android_ripple={{ color: 'rgba(255,255,255,0.12)', borderless: true }}
      style={({ pressed }) => [
        { width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : disabled ? 0.4 : 1 },
        style,
      ]}
    >
      <Icon name={icon} size={iconSize} color={color} />
    </Pressable>
  );
}

export function PrimaryButton({ title, onPress, style, variant = 'lime', icon }: { title: string; onPress?: () => void; style?: StyleProp<ViewStyle>; variant?: 'lime' | 'paper' | 'outline' | 'ghost'; icon?: IconName }) {
  const bg = variant === 'lime' ? colors.lime : variant === 'paper' ? colors.paper : 'transparent';
  const fg = variant === 'lime' || variant === 'paper' ? colors.ink : colors.paper;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        { height: 52, borderRadius: 26, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, paddingHorizontal: 20, opacity: pressed ? 0.8 : 1 },
        variant === 'outline' && { borderWidth: 1, borderColor: colors.line },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={18} color={fg} /> : null}
      <Text style={{ fontFamily: fonts.semibold, fontSize: 16, color: fg }}>{title}</Text>
    </Pressable>
  );
}

/** Pill chip. `selected` fills it lime. */
export function Chip({
  label, selected, onPress, icon, size = 'm', style,
}: { label: string; selected?: boolean; onPress?: () => void; icon?: IconName; size?: 's' | 'm' | 'l'; style?: StyleProp<ViewStyle> }) {
  const h = size === 's' ? 24 : size === 'l' ? 44 : 32;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      onPress={onPress}
      disabled={!onPress}
      hitSlop={h < 44 ? (44 - h) / 2 : 0}
      style={({ pressed }) => [
        {
          height: h, paddingHorizontal: size === 's' ? 10 : size === 'l' ? 16 : 14, borderRadius: h / 2,
          borderWidth: 1, borderColor: selected ? colors.lime : colors.line,
          backgroundColor: selected ? colors.lime : size === 's' ? colors.graphite2 : 'transparent',
          flexDirection: 'row', alignItems: 'center', gap: 6, opacity: pressed ? 0.75 : 1,
        },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={size === 'l' ? 16 : 12} color={selected ? colors.ink : colors.lime} strokeWidth={size === 'l' ? 1.8 : 2.4} /> : null}
      <Text style={{ fontFamily: selected ? fonts.semibold : fonts.body, fontSize: size === 's' ? 12 : 14, color: selected ? colors.ink : colors.paper }}>{label}</Text>
    </Pressable>
  );
}

export function Avatar({ initials, size = 32, tone = 'plain' }: { initials: string; size?: number; tone?: 'lime' | 'paper' | 'plain' }) {
  const bg = tone === 'lime' ? colors.lime : tone === 'paper' ? colors.paper : colors.line;
  const fg = tone === 'plain' ? colors.paper : colors.ink;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: fonts.semibold, fontSize: size * 0.375, color: fg }}>{initials}</Text>
    </View>
  );
}

/** Underlined text tabs ("For you · Trending …", "Top · Newest …"). */
export function TextTabs<T extends string>({ tabs, value, onChange, size = 15, gap = 18 }: { tabs: readonly T[]; value: T; onChange: (t: T) => void; size?: number; gap?: number }) {
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap }}>
      {tabs.map((t) => {
        const on = t === value;
        return (
          <Pressable key={t} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => onChange(t)} style={{ height: 40, alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Text style={{ fontFamily: on ? fonts.semibold : fonts.medium, fontSize: size, color: on ? colors.paper : colors.smoke }}>{t}</Text>
            <View style={{ width: 16, height: 2, borderRadius: 1, backgroundColor: on ? colors.lime : 'transparent' }} />
          </Pressable>
        );
      })}
    </View>
  );
}

export function Divider({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: StyleSheet.hairlineWidth * 2, backgroundColor: colors.line }, style]} />;
}

/** Thin progress bar. */
export function Progress({ value, height = 3, style }: { value: number; height?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ height, borderRadius: height, backgroundColor: colors.line, overflow: 'hidden' }, style]}>
      <View style={{ width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%`, height, backgroundColor: colors.lime }} />
    </View>
  );
}
