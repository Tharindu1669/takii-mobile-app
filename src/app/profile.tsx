import React, { useState } from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrackRow } from '@/components/TrackRow';
import { Avatar, Caption, IconButton, Kicker, TextTabs, Title } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { me, tracks } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const TABS = ['Tracks', 'Drafts'] as const;

/** You & settings (flow 06): profile, your tracks and drafts, settings two levels deep at most. */
export default function ProfileScreen() {
  const app = useApp();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Tracks');
  const [settings, setSettings] = useState({ notifications: true, autoplay: true, dataSaver: false, explicit: false, wifiOnly: true });
  const mine = tab === 'Tracks' ? tracks.slice(0, 2) : tracks.slice(6, 7);
  const toggle = (k: keyof typeof settings) => setSettings((s) => ({ ...s, [k]: !s[k] }));

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={{ height: 56, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton icon="back" label="Back" onPress={() => router.back()} />
        <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>Profile</Text>
        <IconButton icon="edit" label="Edit profile" onPress={() => app.showToast('Edit profile comes with the API.')} />
      </View>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}>
        <View style={{ alignItems: 'center', gap: 8, paddingTop: 8 }}>
          <Avatar initials={me.initials} size={88} tone="lime" />
          <Title>{me.name}</Title>
          <Caption>{me.handle}</Caption>
          <View style={{ flexDirection: 'row', gap: 28, marginTop: 4 }}>
            {[['Followers', '312'], ['Following', '48'], ['Plays', '2.1k']].map(([k, v]) => (
              <View key={k} style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: fonts.display, fontSize: 21, color: colors.paper }}>{v}</Text>
                <Caption>{k}</Caption>
              </View>
            ))}
          </View>
        </View>

        <View style={{ marginTop: 16, paddingHorizontal: 8 }}>
          <TextTabs tabs={TABS} value={tab} onChange={setTab} />
        </View>
        <View style={{ borderRadius: 28, backgroundColor: colors.graphite, padding: 8, marginTop: 4 }}>
          {mine.map((t, i) => (
            <TrackRow key={t.id} first={i === 0} title={t.title} meta={tab === 'Drafts' ? 'Draft · not published' : `${t.plays.toLocaleString()} plays`} version={t.version} duration={t.duration} cover={t.cover} onPress={() => { app.play(t.id, 'Your tracks'); router.push('/player'); }} />
          ))}
        </View>

        <Kicker style={{ marginTop: 28, marginBottom: 6, marginLeft: 8 }}>Settings</Kicker>
        <View style={{ borderRadius: 28, backgroundColor: colors.graphite, paddingHorizontal: 16 }}>
          {([
            ['notifications', 'Notifications', 'New versions, replies, followers'],
            ['autoplay', 'Autoplay', 'Keep playing similar songs'],
            ['dataSaver', 'Data saver', 'Lower quality on mobile data'],
            ['wifiOnly', 'Download on Wi-Fi only', 'Mobile only'],
            ['explicit', 'Hide explicit songs', undefined],
          ] as const).map(([k, title, note], i) => (
            <View key={k} style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: i ? 1 : 0, borderTopColor: colors.line }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts.body, fontSize: 16, color: colors.paper }}>{title}</Text>
                {note ? <Caption>{note}</Caption> : null}
              </View>
              <Switch
                accessibilityLabel={title}
                value={settings[k]}
                onValueChange={() => toggle(k)}
                trackColor={{ false: colors.line, true: colors.lime }}
                thumbColor={settings[k] ? colors.ink : colors.smoke}
                ios_backgroundColor={colors.line}
              />
            </View>
          ))}
        </View>

        <View style={{ marginTop: 12, borderRadius: 28, backgroundColor: colors.graphite, paddingHorizontal: 16 }}>
          {[
            ['Edit your sound', 'Re-pick your moods and genres', () => router.push('/welcome?step=sound')],
            ['Account & security', 'Email, password, devices', () => app.showToast('Account settings come with the API.')],
            ['Sign out', undefined, () => router.replace('/welcome')],
          ].map(([title, note, onPress], i) => (
            <Pressable key={title as string} accessibilityRole="button" onPress={onPress as () => void} style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', borderTopWidth: i ? 1 : 0, borderTopColor: colors.line }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts.body, fontSize: 16, color: title === 'Sign out' ? colors.lime : colors.paper }}>{title as string}</Text>
                {note ? <Caption>{note as string}</Caption> : null}
              </View>
              {title !== 'Sign out' ? <Icon name="right" size={18} color={colors.smoke} /> : null}
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
