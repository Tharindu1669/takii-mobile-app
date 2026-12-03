import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors, fonts } from '@/theme';

export const MODES = ['Listen', 'Create', 'Refine'] as const;
export type Mode = (typeof MODES)[number];

/**
 * The three-mode switch at the bottom of every main screen.
 * Labels instead of icons: Listen · Create · Refine.
 */
export function ModeSwitch({ value, onChange }: { value: Mode; onChange: (m: Mode) => void }) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="Modes"
      style={{ height: 52, padding: 4, borderRadius: 26, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.ink, flexDirection: 'row' }}
    >
      {MODES.map((m) => {
        const on = m === value;
        return (
          <Pressable
            key={m}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(m)}
            style={{ flex: 1, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? colors.lime : 'transparent' }}
          >
            <Text style={{ fontFamily: on ? fonts.semibold : fonts.medium, fontSize: 15, color: on ? colors.ink : colors.smoke }}>{m}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
