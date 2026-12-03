import React, { useRef, useState } from 'react';
import { LayoutChangeEvent, PanResponder, Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { PrimaryButton } from '@/components/ui';
import { fmtTime, instruments } from '@/data';
import { colors, fonts } from '@/theme';

/** Add an instrument to the selected range. */
export default function InstrumentSheet() {
  const { from = '42', to = '70' } = useLocalSearchParams<{ from?: string; to?: string }>();
  return (
    <Sheet
      height={560}
      title="Add an instrument"
      subtitle={<Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.lime }}>{fmtTime(+from)} – {fmtTime(+to)}</Text>}
    >
      <Body />
    </Sheet>
  );
}

function Body() {
  const { close } = useSheet();
  const [pick, setPick] = useState('Tabla');
  const [amount, setAmount] = useState(0.35);

  return (
    <View style={{ flex: 1, paddingHorizontal: 24 }}>
      <View style={{ marginTop: 21, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {instruments.map((ins) => {
          const on = ins === pick;
          return (
            <Pressable
              key={ins}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => setPick(ins)}
              style={{ width: '31.5%', height: 64, borderRadius: 20, borderWidth: 1, borderColor: on ? colors.lime : colors.line, backgroundColor: on ? colors.lime : 'transparent', alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontFamily: on ? fonts.semibold : fonts.body, fontSize: 15, color: on ? colors.ink : colors.paper }}>{ins}</Text>
            </Pressable>
          );
        })}
      </View>
      <View style={{ marginTop: 24, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>How much</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>Subtle · Bold</Text>
      </View>
      <Slider value={amount} onChange={setAmount} />
      <View style={{ flex: 1 }} />
      <PrimaryButton title="Make a draft" onPress={() => close(() => router.push({ pathname: '/compare', params: { instrument: pick } }))} />
    </View>
  );
}

function Slider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const w = useRef(1);
  const start = useRef(0);
  const [, force] = useState(0);
  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        start.current = e.nativeEvent.locationX;
        onChange(Math.max(0, Math.min(1, start.current / w.current)));
      },
      onPanResponderMove: (_, g) => onChange(Math.max(0, Math.min(1, (start.current + g.dx) / w.current))),
    }),
  ).current;
  return (
    <View
      {...pan.panHandlers}
      accessibilityRole="adjustable"
      accessibilityLabel="How much"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      onLayout={(e: LayoutChangeEvent) => { w.current = e.nativeEvent.layout.width; force((n) => n + 1); }}
      style={{ marginTop: 8, height: 32, justifyContent: 'center' }}
    >
      <View pointerEvents="none" style={{ height: 4, borderRadius: 2, backgroundColor: colors.line }}>
        <View style={{ width: `${value * 100}%`, height: 4, borderRadius: 2, backgroundColor: colors.lime }} />
        <View style={{ position: 'absolute', left: value * w.current - 11, top: -9, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.lime }} />
      </View>
    </View>
  );
}
