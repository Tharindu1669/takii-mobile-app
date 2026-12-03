import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { Cover } from '@/components/Cover';
import { Icon } from '@/components/Icon';
import { Kicker } from '@/components/ui';
import { about, fmtCount, fmtTime, madeWith } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** About this track: story, the AI agents that made it, and details. */
export default function AboutSheet() {
  return (
    <Sheet height={720} title="About this track">
      <Body />
    </Sheet>
  );
}

function Body() {
  const app = useApp();
  const { close } = useSheet();
  const t = app.current;
  const details: [string, string, (() => void)?][] = [
    ['Mood', t.mood],
    ['Tags', t.tags.join(' · ')],
    ['Length', fmtTime(t.duration)],
    ['Released', t.released],
    ['Versions', `${t.version} versions ›`, () => close(() => router.push('/sheets/versions'))],
    ['Plays', fmtCount(t.plays)],
  ];

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <Cover variant={t.cover} size={64} radius={16} />
        <View>
          <Text style={{ fontFamily: fonts.display, fontSize: 21, lineHeight: 28, color: colors.paper }}>{t.title}</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.smoke }}>
            {t.creator} · <Text style={{ fontFamily: fonts.mono, color: colors.lime }}>v{t.version}</Text>
          </Text>
        </View>
      </View>
      <Text style={{ marginTop: 16, fontFamily: fonts.body, fontSize: 15, lineHeight: 22, color: colors.paper }}>{about}</Text>

      <Kicker style={{ marginTop: 24, marginBottom: 8 }}>Made with</Kicker>
      {madeWith.map((m) => (
        <View key={m.role} style={{ flexDirection: 'row', gap: 14, paddingVertical: 10, borderTopWidth: 1, borderTopColor: colors.line }}>
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: colors.graphite2, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="agents" size={16} color={colors.lime} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.paper }}>
              <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.smoke }}>{m.role.toUpperCase()}  </Text>
              {m.tool}
            </Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.smoke }}>{m.note}</Text>
          </View>
        </View>
      ))}

      <Kicker style={{ marginTop: 24, marginBottom: 8 }}>Details</Kicker>
      {details.map(([k, v, onPress]) => (
        <Pressable key={k} disabled={!onPress} onPress={onPress} accessibilityRole={onPress ? 'link' : undefined} style={{ flexDirection: 'row', justifyContent: 'space-between', height: 44, alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.line }}>
          <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.smoke }}>{k}</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 14, color: onPress ? colors.lime : colors.paper }}>{v}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
