import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Cover } from '@/components/Cover';
import { SeekBar } from '@/components/SeekBar';
import { Caption, IconButton, Kicker } from '@/components/ui';
import { lyrics } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Lyrics full screen. The line being sung is lit, past lines dim. */
export default function LyricsScreen() {
  const app = useApp();
  const t = app.current;
  const all = lyrics.sections.flatMap((s) => s.lines);
  const perLine = t.duration / (all.length + 2);
  const activeIdx = Math.min(all.length - 1, Math.floor(app.position / perLine));
  let n = -1;

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={{ height: 56, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <IconButton icon="down" label="Back to the player" onPress={() => router.back()} />
        <Cover variant={t.cover} size={36} />
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text numberOfLines={1} style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>{t.title}</Text>
          <Caption numberOfLines={1}>{t.creator}</Caption>
        </View>
        <IconButton icon="share" label="Share lyrics" onPress={() => app.showToast('Lyrics link copied.')} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24, gap: 28 }}>
        {lyrics.sections.map((s) => (
          <View key={s.label} style={{ gap: 10 }}>
            <Kicker>{s.label}</Kicker>
            {s.lines.map((l) => {
              n += 1;
              const state = n === activeIdx ? 'now' : n < activeIdx ? 'past' : 'next';
              return (
                <Text
                  key={l}
                  style={{
                    fontFamily: fonts.display, fontSize: 28, lineHeight: 34, letterSpacing: -0.6,
                    color: state === 'now' ? colors.paper : state === 'past' ? colors.dim : colors.smoke,
                  }}
                >
                  {l}
                </Text>
              );
            })}
          </View>
        ))}
        <Caption>Lyrics written with Claude</Caption>
      </ScrollView>

      <View style={{ paddingHorizontal: 24, paddingBottom: 8 }}>
        <SeekBar position={app.position} duration={t.duration} onSeek={app.seek} />
        <View style={{ marginTop: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <IconButton icon="prev" label="Previous" size={56} iconSize={24} onPress={app.prev} />
          <IconButton icon={app.playing ? 'pause' : 'play'} label={app.playing ? 'Pause' : 'Play'} size={64} iconSize={26} bg={colors.lime} color={colors.ink} onPress={app.toggle} />
          <IconButton icon="next" label="Next" size={56} iconSize={24} onPress={app.next} />
        </View>
      </View>
    </SafeAreaView>
  );
}
