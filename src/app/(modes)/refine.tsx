import React, { useMemo, useState } from 'react';
import { GestureResponderEvent, LayoutChangeEvent, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/AppHeader';
import { Cover } from '@/components/Cover';
import { Icon, IconName } from '@/components/Icon';
import { Waveform } from '@/components/Waveform';
import { Display, IconButton } from '@/components/ui';
import { fmtTime, stems, tracks, waveform } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const LABEL_W = 44;
const GAP = 12;
const BAR = 4;
const BAR_GAP = 2;
const CLIP = 28; // seconds selected by default (0:42 – 1:10)

const ACTIONS: { label: string; icon: IconName; onPress: 'instrument' | 'draft' }[] = [
  { label: 'Instrument', icon: 'plus', onPress: 'instrument' },
  { label: 'Change beat', icon: 'wave', onPress: 'draft' },
  { label: 'Add beat', icon: 'plus', onPress: 'draft' },
  { label: 'Remove', icon: 'trash', onPress: 'draft' },
];

/** Refine: edit a clip of an existing track. Pick a range and a stem, then ask for a change. */
export default function RefineScreen() {
  const app = useApp();
  const t = app.current;
  const [stem, setStem] = useState<(typeof stems)[number]>('Beat');
  const [start, setStart] = useState(42);
  const [waveW, setWaveW] = useState(0);
  const [text, setText] = useState('');
  const [draft, setDraft] = useState<string | null>('Draft v4 is ready');
  const [previewing, setPreviewing] = useState(false);

  const duration = Math.max(t.duration, 120);
  const count = Math.max(10, Math.floor((waveW + BAR_GAP) / (BAR + BAR_GAP)));
  const waves = useMemo(() => stems.map((_, i) => waveform(i + 3 + t.id.length, count)), [count, t.id]);
  const end = Math.min(duration, start + CLIP);
  const from = start / duration;
  const to = end / duration;
  const head = Math.min(1, app.position / duration);

  const pickRange = (e: GestureResponderEvent) => {
    if (!waveW) return;
    const x = e.nativeEvent.locationX;
    const sec = Math.round((x / waveW) * duration - CLIP / 2);
    setStart(Math.max(0, Math.min(duration - CLIP, sec)));
  };

  const makeDraft = (what: string) => {
    setDraft(null);
    app.showToast(`Making a draft: ${what}…`);
    setTimeout(() => setDraft(`Draft v${t.version + 1} is ready`), 1600);
  };

  const pickTrack = () => {
    const i = tracks.findIndex((x) => x.id === t.id);
    const nt = tracks[(i + 1) % tracks.length];
    app.play(nt.id, 'Refine');
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <AppHeader showPlaylists={false} />
      <ScrollView contentContainerStyle={{ paddingBottom: 16 }} keyboardShouldPersistTaps="handled">
        <Display style={{ marginLeft: 24, marginTop: 4 }}>Refine</Display>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Track: ${t.title}, version ${t.version}. Change track`}
          onPress={pickTrack}
          style={{ marginLeft: 24, marginTop: 8, alignSelf: 'flex-start', height: 40, paddingLeft: 6, paddingRight: 14, borderRadius: 20, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 10 }}
        >
          <Cover variant={t.cover} size={28} radius={14} />
          <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.paper }}>
            {t.title} · <Text style={{ fontFamily: fonts.mono, color: colors.lime }}>v{t.version}</Text>
          </Text>
          <Icon name="down" size={16} color={colors.smoke} />
        </Pressable>

        {/* Clip editor */}
        <View accessibilityLabel="Clip editor" style={{ marginTop: 24, marginHorizontal: 16, paddingTop: 16, paddingRight: 12, paddingBottom: 12, paddingLeft: 16, borderRadius: 28, backgroundColor: colors.graphite }}>
          <View>
            <View style={{ height: 14, marginLeft: LABEL_W + GAP, marginBottom: 4 }}>
              {[0, 30, 60, 90, 120, 150, 180].filter((sec) => sec <= duration - 10).map((sec) => (
                <Text key={sec} style={{ position: 'absolute', left: (sec / duration) * waveW, fontFamily: fonts.mono, fontSize: 10, color: colors.smoke }}>{fmtTime(sec)}</Text>
              ))}
            </View>
            {stems.map((s, i) => {
              const on = s === stem;
              return (
                <View key={s} style={{ flexDirection: 'row', alignItems: 'center', gap: GAP, height: 44 }}>
                  <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => setStem(s)} style={{ width: LABEL_W, height: 44, justifyContent: 'center' }}>
                    <Text style={{ fontFamily: on ? fonts.semibold : fonts.body, fontSize: 13, color: on ? colors.paper : colors.smoke }}>{s}</Text>
                  </Pressable>
                  <Pressable
                    accessibilityLabel={`${s} waveform. Tap to move the selection`}
                    onPress={(e) => { setStem(s); pickRange(e); }}
                    onLayout={i === 0 ? (e: LayoutChangeEvent) => setWaveW(e.nativeEvent.layout.width) : undefined}
                    style={{ flex: 1, height: 28, overflow: 'hidden' }}
                  >
                    <Waveform values={waves[i]} height={28} from={on ? from : 0} to={on ? to : 0} active={colors.lime} />
                  </Pressable>
                </View>
              );
            })}
            {waveW ? (
              <>
                <View pointerEvents="none" style={{ position: 'absolute', left: LABEL_W + GAP + from * waveW - 2, top: 18, bottom: 0, width: (to - from) * waveW + 4, borderRadius: 8, borderWidth: 1.5, borderColor: colors.lime, backgroundColor: colors.limeWash }} />
                <View pointerEvents="none" style={{ position: 'absolute', left: LABEL_W + GAP + head * waveW, top: 14, bottom: 0, width: 2, backgroundColor: colors.paper }} />
              </>
            ) : null}
          </View>
          <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.lime }}>
              {fmtTime(start)} – {fmtTime(end)} · {stem}
            </Text>
            <IconButton
              icon={previewing ? 'pause' : 'play'}
              iconSize={18}
              size={40}
              label={previewing ? 'Pause selection' : 'Play selection'}
              onPress={() => {
                setPreviewing((p) => !p);
                if (!previewing) app.seek(start);
              }}
            />
          </View>
        </View>

        {/* Actions */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }} style={{ marginTop: 16, flexGrow: 0 }}>
          {ACTIONS.map((a, i) => (
            <Pressable
              key={a.label}
              accessibilityRole="button"
              onPress={() =>
                a.onPress === 'instrument'
                  ? router.push({ pathname: '/sheets/instrument', params: { from: String(start), to: String(end) } })
                  : makeDraft(`${a.label.toLowerCase()} on ${stem.toLowerCase()}`)
              }
              style={({ pressed }) => ({
                height: 44, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderColor: colors.line,
                backgroundColor: i === 0 ? colors.graphite2 : 'transparent', flexDirection: 'row', alignItems: 'center', gap: 6, opacity: pressed ? 0.7 : 1,
              })}
            >
              <Icon name={a.icon} size={16} color={colors.lime} />
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.paper }}>{a.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Describe a change */}
        <View style={{ marginTop: 16, marginHorizontal: 16, height: 56, paddingLeft: 20, paddingRight: 6, borderRadius: 28, backgroundColor: colors.graphite, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <TextInput
            accessibilityLabel="Describe a change"
            placeholder="Make the beat lighter here…"
            placeholderTextColor={colors.smoke}
            value={text}
            onChangeText={setText}
            onSubmitEditing={() => { if (text.trim()) { makeDraft(text.trim()); setText(''); } }}
            style={{ flex: 1, height: 44, color: colors.paper, fontFamily: fonts.body, fontSize: 16 }}
          />
          <IconButton icon="send" label="Send" bg={colors.lime} color={colors.ink} onPress={() => { makeDraft(text.trim() || 'your change'); setText(''); }} />
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={!draft}
          onPress={() => router.push('/compare')}
          style={{ marginTop: 20, marginHorizontal: 24, height: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: draft ? colors.lime : colors.dim }} />
            <Text style={{ fontFamily: fonts.body, fontSize: 15, color: draft ? colors.paper : colors.smoke }}>{draft ?? 'Making a draft…'}</Text>
          </View>
          {draft ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.lime }}>Compare</Text>
              <Icon name="right" size={18} color={colors.lime} />
            </View>
          ) : null}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
