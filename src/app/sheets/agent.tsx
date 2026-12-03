import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { Chip, PrimaryButton } from '@/components/ui';
import { languages, vocalistModels, voices } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const MODELS: Record<string, { id: string; name: string; note: string; accent?: boolean }[]> = {
  Vocalist: vocalistModels,
  Composer: [
    { id: 'takii', name: 'takii AI', note: 'Included' },
    { id: 'suno', name: 'Suno', note: 'Connect', accent: true },
    { id: 'own', name: 'Your own stems', note: 'Upload' },
  ],
  Mixer: [
    { id: 'takii', name: 'takii AI', note: 'Included' },
    { id: 'own', name: 'Your own master', note: 'Upload' },
  ],
};

const STYLE: Record<string, { label: string; options: string[]; instructions: string }> = {
  Vocalist: { label: 'Voice', options: voices, instructions: 'Soft and close to the mic. Let the chorus open up a little.' },
  Composer: { label: 'Style', options: ['Lofi', 'Ambient', 'Acoustic', 'Synth'], instructions: 'Slow, 78 bpm. Piano leads, light rain in the background.' },
  Mixer: { label: 'Feel', options: ['Warm', 'Clean', 'Loud'], instructions: 'Keep the piano upfront and the drums soft.' },
};

/** Agent setup sheet (design: Vocalist, agent 3 of 3). */
export default function AgentSheet() {
  const { role = 'Vocalist', index = '3', total = '3' } = useLocalSearchParams<{ role?: string; index?: string; total?: string }>();
  return (
    <Sheet height={680} kicker={`Agent ${index} of ${total}`} title={role}>
      <Body role={role} />
    </Sheet>
  );
}

function Body({ role }: { role: string }) {
  const app = useApp();
  const { close } = useSheet();
  const models = MODELS[role] ?? vocalistModels;
  const st = STYLE[role] ?? STYLE.Vocalist;
  const [model, setModel] = useState(models[0].id);
  const [ins, setIns] = useState(st.instructions);
  const [opt, setOpt] = useState(st.options[0]);
  const [lang, setLang] = useState(languages[0]);

  return (
    <View style={{ flex: 1, paddingHorizontal: 24 }}>
      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
        <Text style={{ marginTop: 16, paddingBottom: 8, fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>{role === 'Vocalist' ? 'Who sings it' : 'Who makes it'}</Text>
        <View accessibilityRole="radiogroup">
          {models.map((m) => {
            const on = model === m.id;
            return (
              <Pressable key={m.id} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => setModel(m.id)} style={{ height: 52, flexDirection: 'row', alignItems: 'center', gap: 14, borderTopWidth: 1, borderTopColor: colors.line }}>
                <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: on ? colors.lime : colors.dim, alignItems: 'center', justifyContent: 'center' }}>
                  {on ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.lime }} /> : null}
                </View>
                <Text style={{ flex: 1, fontFamily: fonts.body, fontSize: 16, color: colors.paper }}>{m.name}</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 13, color: m.accent ? colors.lime : colors.smoke }}>{m.note}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={{ marginTop: 21, fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>Instructions</Text>
        <TextInput
          accessibilityLabel="Instructions"
          multiline
          value={ins}
          onChangeText={setIns}
          style={{ marginTop: 8, minHeight: 92, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.ink, color: colors.paper, fontFamily: fonts.body, fontSize: 16, lineHeight: 22, textAlignVertical: 'top' }}
        />

        <Text style={{ marginTop: 21, fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>{st.label}</Text>
        <View style={{ marginTop: 8, flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          {st.options.map((o) => (
            <Chip key={o} size="s" label={o} selected={o === opt} onPress={() => setOpt(o)} />
          ))}
        </View>

        {role === 'Vocalist' ? (
          <>
            <Text style={{ marginTop: 16, fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>Language</Text>
            <View style={{ marginTop: 8, flexDirection: 'row', gap: 8 }}>
              {languages.map((l) => (
                <Chip key={l} size="s" label={l} selected={l === lang} onPress={() => setLang(l)} />
              ))}
            </View>
          </>
        ) : null}
      </ScrollView>
      <PrimaryButton title="Save agent" onPress={() => close(() => app.showToast(`${role} saved.`))} style={{ marginTop: 12 }} />
    </View>
  );
}
