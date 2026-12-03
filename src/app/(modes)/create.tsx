import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/AppHeader';
import { Icon } from '@/components/Icon';
import { Body, Display, Kicker, PrimaryButton, Progress } from '@/components/ui';
import { Agent, agents as seed, brief as seedBrief } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Create: chain AI agents. Each one hands its work to the next. */
export default function CreateScreen() {
  const app = useApp();
  const [brief, setBrief] = useState(seedBrief);
  const [editing, setEditing] = useState(false);
  const [chain, setChain] = useState<Agent[]>(seed);
  const [progress, setProgress] = useState(0.4);
  const [running, setRunning] = useState(true);

  const workingIdx = chain.findIndex((a) => a.status === 'working');
  const working = chain[workingIdx];
  const allDone = chain.every((a) => a.status === 'done');

  // Simulated generation: the working agent fills up, then hands off.
  useEffect(() => {
    if (!running || workingIdx < 0) return;
    const t = setInterval(() => setProgress((p) => Math.min(1, p + 0.04)), 500);
    return () => clearInterval(t);
  }, [running, workingIdx]);

  useEffect(() => {
    if (progress < 1 || workingIdx < 0) return;
    setChain((c) => c.map((a, i) => (i === workingIdx ? { ...a, status: 'done' } : i === workingIdx + 1 ? { ...a, status: 'working' } : a)));
    setProgress(0);
  }, [progress, workingIdx]);

  const restart = () => {
    setChain(seed.map((a, i) => ({ ...a, status: i === 0 ? 'done' : i === 1 ? 'working' : 'waiting' })));
    setProgress(0);
    setRunning(true);
  };

  const remaining = working ? Math.max(1, Math.round((1 - progress) * 12.5 + (chain.length - workingIdx - 1) * 12.5)) : 0;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <AppHeader showPlaylists={false} />
      <ScrollView contentContainerStyle={{ paddingBottom: 16 }} keyboardShouldPersistTaps="handled">
        <View style={{ paddingHorizontal: 24, paddingTop: 4 }}>
          <Display>Create</Display>
          <Body color={colors.smoke} style={{ marginTop: 6 }}>Chain AI agents. Each one hands its work to the next.</Body>
        </View>

        {/* Brief */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Edit the brief"
          onPress={() => setEditing(true)}
          style={{ marginTop: 21, marginHorizontal: 16, paddingVertical: 16, paddingLeft: 20, paddingRight: 16, borderRadius: 24, backgroundColor: colors.graphite, flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}
        >
          <View style={{ flex: 1, gap: 4 }}>
            <Kicker>Brief</Kicker>
            {editing ? (
              <TextInput
                autoFocus
                multiline
                value={brief}
                onChangeText={setBrief}
                onBlur={() => setEditing(false)}
                style={{ fontFamily: fonts.body, fontSize: 17, lineHeight: 24, color: colors.paper, padding: 0 }}
              />
            ) : (
              <Text style={{ fontFamily: fonts.body, fontSize: 17, lineHeight: 24, color: colors.paper }}>{brief}</Text>
            )}
          </View>
          <Icon name={editing ? 'check' : 'edit'} size={18} color={editing ? colors.lime : colors.smoke} />
        </Pressable>

        {/* Agent chain */}
        <View style={{ marginTop: 24, marginHorizontal: 24 }}>
          {chain.map((a, i) => {
            const last = i === chain.length - 1;
            const href = a.role === 'Songwriter' ? '/songwriter' : { pathname: '/sheets/agent' as const, params: { role: a.role, index: String(i + 1), total: String(chain.length) } };
            return (
              <Pressable key={a.id} accessibilityRole="button" accessibilityLabel={`${a.role}, ${a.status}`} onPress={() => router.push(href as never)} style={{ flexDirection: 'row', gap: 16, paddingTop: 4, paddingBottom: 20 }}>
                {!last ? <View style={{ position: 'absolute', left: 11, top: 32, bottom: -8, width: 2, backgroundColor: a.status === 'done' ? colors.lime : colors.line }} /> : null}
                <View style={{ paddingTop: 2 }}>
                  {a.status === 'done' ? (
                    <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name="check" size={14} color={colors.ink} strokeWidth={2.6} />
                    </View>
                  ) : a.status === 'working' ? (
                    <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: colors.lime, alignItems: 'center', justifyContent: 'center' }}>
                      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: running ? colors.lime : colors.dim }} />
                    </View>
                  ) : (
                    <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: colors.dim }} />
                  )}
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontFamily: fonts.semibold, fontSize: 18, lineHeight: 24, color: colors.paper }}>{a.role}</Text>
                    <Icon name="right" size={18} color={colors.smoke} />
                  </View>
                  <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.smoke }}>{a.setup}</Text>
                  <Text style={{ marginTop: 4, fontFamily: fonts.mono, fontSize: 12, lineHeight: 16, color: a.status === 'done' ? colors.lime : a.status === 'working' ? colors.paper : colors.smoke }}>
                    {a.status === 'done' ? a.doneNote : a.status === 'working' ? `${running ? 'WORKING' : 'PAUSED'} · ${Math.round(progress * 100)}%` : a.waitingNote ?? `WAITING FOR THE ${chain[i - 1]?.role.toUpperCase()}`}
                  </Text>
                  {a.status === 'working' ? <Progress value={progress} style={{ marginTop: 8 }} /> : null}
                </View>
              </Pressable>
            );
          })}
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              const n = chain.length + 1;
              setChain((c) => [...c, { id: `a${n}`, role: 'Mixer', setup: 'takii AI · warm master · −14 LUFS', status: allDone ? 'working' : 'waiting', waitingNote: 'WAITING FOR THE VOCALIST', doneNote: 'DONE · MASTERED' }]);
              app.showToast('Mixer added to the chain.');
            }}
            style={{ marginTop: 4, height: 48, borderRadius: 24, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.dim, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            <Icon name="plus" size={18} color={colors.smoke} />
            <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.smoke }}>Add an agent</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Status row */}
      <View style={{ marginHorizontal: 24, minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        {allDone ? (
          <>
            <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.paper }}>Your song is ready</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <PrimaryButton title="Again" variant="outline" onPress={restart} style={{ height: 40 }} />
              <PrimaryButton title="Listen" icon="play" onPress={() => { app.play('t1', 'Your new song'); router.push('/player'); }} style={{ height: 40 }} />
            </View>
          </>
        ) : (
          <>
            <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.smoke }}>
              {working?.role} {running ? 'is working…' : 'is paused'} <Text style={{ fontFamily: fonts.mono, color: colors.paper }}>~{remaining}s</Text>
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => setRunning((r) => !r)}
              style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 6 }}
            >
              <Icon name={running ? 'stop' : 'play'} size={16} color={colors.paper} />
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.paper }}>{running ? 'Stop' : 'Resume'}</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}
