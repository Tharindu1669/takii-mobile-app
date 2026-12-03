import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { IconButton, Kicker, PrimaryButton, Title } from '@/components/ui';
import { lyrics } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const REWRITES: Record<string, string> = {
  'the city blurs to rain and sand': 'the city melts to rain and sand',
  'every stop a little nearer': 'every stop, a little nearer home',
};

/** Songwriter output: draft lyrics from the songwriter agent. Tap a line to rewrite it. */
export default function SongwriterScreen() {
  const app = useApp();
  const [sections, setSections] = useState(lyrics.sections.map((s, i) => ({ ...s, label: i === 0 ? 'VERSE 1' : s.label })));
  const [selected, setSelected] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [draft, setDraft] = useState(1);

  const rewrite = () => {
    if (!selected) return;
    const next = REWRITES[selected] ?? `${selected}, softly`;
    setSections((ss) => ss.map((s) => ({ ...s, lines: s.lines.map((l) => (l === selected ? next : l)) })));
    setSelected(next);
    setDraft((d) => d + 1);
  };

  const send = () => {
    if (note.trim()) {
      setDraft((d) => d + 1);
      app.showToast('The songwriter is revising…');
      setNote('');
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <View style={{ height: 56, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <IconButton icon="back" label="Back to the chain" onPress={() => router.back()} />
          <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>Songwriter</Text>
          <IconButton icon="more" label="More options" onPress={() => app.showToast('Copy, export or restart the draft.')} />
        </View>

        <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16 }} keyboardShouldPersistTaps="handled">
          <Kicker color={colors.lime}>Draft {draft} · Claude</Kicker>
          <Title style={{ marginTop: 4, fontSize: 32, lineHeight: 38 }}>{lyrics.title}</Title>

          <View style={{ marginTop: 21, gap: 21 }}>
            {sections.map((s) => (
              <View key={s.label} style={{ gap: 6 }}>
                <Kicker>{s.label}</Kicker>
                {s.lines.map((l) => {
                  const on = selected === l;
                  return (
                    <Pressable
                      key={l}
                      accessibilityRole="button"
                      accessibilityState={{ selected: on }}
                      onPress={() => setSelected(on ? null : l)}
                      style={{ paddingVertical: 4, paddingHorizontal: 8, marginHorizontal: -8, borderRadius: 8, backgroundColor: on ? colors.limeWash : 'transparent', borderWidth: 1, borderColor: on ? colors.lime : 'transparent' }}
                    >
                      <Text style={{ fontFamily: fonts.body, fontSize: 18, lineHeight: 26, color: colors.paper }}>{l}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={{ paddingHorizontal: 16, gap: 10, paddingBottom: 8 }}>
          <Pressable
            accessibilityRole="button"
            disabled={!selected}
            onPress={rewrite}
            style={{ alignSelf: 'flex-start', marginLeft: 8, height: 36, paddingHorizontal: 14, borderRadius: 18, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 6, opacity: selected ? 1 : 0.5 }}
          >
            <Icon name="edit" size={14} color={colors.lime} />
            <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.paper }}>{selected ? 'Rewrite this line' : 'Tap a line to rewrite it'}</Text>
          </Pressable>
          <View style={{ height: 52, paddingLeft: 16, paddingRight: 4, borderRadius: 26, backgroundColor: colors.graphite, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TextInput
              accessibilityLabel="Tell the songwriter what to change"
              placeholder="Tell the songwriter what to change"
              placeholderTextColor={colors.smoke}
              value={note}
              onChangeText={setNote}
              onSubmitEditing={send}
              style={{ flex: 1, height: 44, color: colors.paper, fontFamily: fonts.body, fontSize: 16 }}
            />
            <IconButton icon="send" label="Send" bg={colors.lime} color={colors.ink} onPress={send} />
          </View>
          <PrimaryButton
            title="Send to Composer"
            icon="right"
            onPress={() => {
              router.back();
              app.showToast('Lyrics sent to the Composer.');
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
