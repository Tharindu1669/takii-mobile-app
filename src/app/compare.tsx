import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Waveform } from '@/components/Waveform';
import { Body, IconButton, PrimaryButton } from '@/components/ui';
import { waveform } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Compare A/B: tap A or B while it plays; it switches at the same moment. */
export default function CompareScreen() {
  const { instrument = 'Tabla' } = useLocalSearchParams<{ instrument?: string }>();
  const app = useApp();
  const [side, setSide] = useState<'A' | 'B'>('B');
  const [playing, setPlaying] = useState(true);
  const a = useMemo(() => waveform(11, 49), []);
  const b = useMemo(() => waveform(17, 49), []);

  const Card = ({ k, title, note }: { k: 'A' | 'B'; title: string; note: string }) => {
    const on = side === k;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected: on }}
        onPress={() => setSide(k)}
        style={{ flex: 1, height: 112, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 24, borderWidth: 1, borderColor: on ? colors.lime : colors.line, backgroundColor: on ? colors.graphite2 : 'transparent', justifyContent: 'space-between' }}
      >
        <Text style={{ fontFamily: fonts.display, fontSize: 34, lineHeight: 36, color: on ? colors.lime : colors.paper }}>{k}</Text>
        <View>
          <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>{title}</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.smoke }}>{note}</Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={{ height: 56, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton icon="back" label="Back to the editor" onPress={() => router.back()} />
        <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>Compare</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 16 }}>
        <View style={{ paddingHorizontal: 24, paddingTop: 12, gap: 4 }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 32, lineHeight: 38, letterSpacing: -1, color: colors.paper }}>Hear the difference</Text>
          <Body color={colors.smoke}>Tap A or B while it plays. It switches at the same moment.</Body>
        </View>

        <View style={{ marginTop: 21, marginHorizontal: 16, flexDirection: 'row', gap: 8 }}>
          <Card k="A" title="v3 · now" note="What listeners hear" />
          <Card k="B" title="v4 · draft" note={`+ ${instrument}, 0:42 – 1:10`} />
        </View>

        <View style={{ marginTop: 32, marginHorizontal: 24, gap: 10 }}>
          <View style={{ alignItems: 'center' }}>
            <Waveform values={side === 'A' ? a : b} height={64} gap={3} from={0} to={0.53} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.smoke }}>0:58</Text>
            <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.smoke }}>1:10</Text>
          </View>
        </View>

        <View style={{ marginTop: 16, alignItems: 'center' }}>
          <IconButton icon={playing ? 'pause' : 'play'} label={playing ? 'Pause' : 'Play'} size={72} iconSize={30} bg={colors.lime} color={colors.ink} onPress={() => setPlaying((p) => !p)} />
        </View>

        <View style={{ marginTop: 24, marginHorizontal: 16, borderRadius: 24, backgroundColor: colors.graphite, paddingHorizontal: 20, paddingVertical: 6 }}>
          {[
            [`Added ${instrument.toLowerCase()}`, '0:42 – 1:10'],
            ['Beat a little quieter there', '−2 dB'],
          ].map(([k, v], i) => (
            <View key={k} style={{ minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: i ? 1 : 0, borderTopColor: colors.line }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.paper }}>{k}</Text>
              <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.lime }}>{v}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 8 }}>
        <PrimaryButton title="Discard" variant="outline" style={{ flex: 1 }} onPress={() => { router.back(); app.showToast('Draft discarded.'); }} />
        <PrimaryButton title="Keep as v4" style={{ flex: 1 }} onPress={() => { router.back(); app.showToast('Saved as v4. Listeners hear it next.'); }} />
      </View>
    </SafeAreaView>
  );
}
