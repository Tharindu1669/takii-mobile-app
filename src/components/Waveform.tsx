import React from 'react';
import { View } from 'react-native';
import { colors } from '@/theme';

/** Bar waveform. Bars from `from` to `to` (0..1) are lime, the rest Line grey. */
export function Waveform({
  values, height, barWidth = 4, gap = 2, from = 0, to = 0, active = colors.lime, idle = colors.line,
}: { values: number[]; height: number; barWidth?: number; gap?: number; from?: number; to?: number; active?: string; idle?: string }) {
  return (
    <View pointerEvents="none" style={{ flexDirection: 'row', alignItems: 'center', gap, height }}>
      {values.map((v, i) => {
        const t = i / values.length;
        const on = t >= from && t < to;
        return <View key={i} style={{ width: barWidth, height: Math.max(3, v * height), borderRadius: 1, backgroundColor: on ? active : idle }} />;
      })}
    </View>
  );
}
