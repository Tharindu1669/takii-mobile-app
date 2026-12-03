import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { Cover } from '@/components/Cover';
import { Icon, IconName } from '@/components/Icon';
import { IconButton } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Player ··· menu. Download lives here (mobile only). */
export default function MoreSheet() {
  return (
    <Sheet>
      <Body />
    </Sheet>
  );
}

function Body() {
  const app = useApp();
  const { close } = useSheet();
  const t = app.current;

  const items: ({ icon: IconName; title: string; note?: string; onPress: () => void; divider?: boolean } | null)[] = [
    Platform.OS !== 'web'
      ? { icon: 'download', title: 'Download', note: 'Listen offline. Android and iOS only', onPress: () => close(() => app.showToast('Downloading. Waits for Wi-Fi.')) }
      : null,
    { icon: 'queue', title: 'Add to queue', onPress: () => close(() => { app.addToQueue(t.id); app.showToast('Added to queue.'); }) },
    { icon: 'playNext', title: 'Play next', onPress: () => close(() => { app.playNext(t.id); app.showToast('Plays next.'); }) },
    { icon: 'user', title: 'Go to creator', note: t.creator, divider: true, onPress: () => close(() => app.showToast('Creator profiles arrive with the API.')) },
    { icon: 'info', title: 'About this track', onPress: () => close(() => router.push('/sheets/about')) },
    { icon: 'minus', title: 'Not interested', note: 'Show fewer songs like this', divider: true, onPress: () => close(() => app.showToast('Not interested. We will show less like this.', () => {})) },
    { icon: 'flag', title: 'Report', onPress: () => close(() => app.showToast('Thanks. We will review this track.')) },
  ];

  return (
    <View style={{ paddingHorizontal: 24 }}>
      <View style={{ marginTop: 13, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <Cover variant={t.cover} size={48} radius={12} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.semibold, fontSize: 16, color: colors.paper }}>{t.title}</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>{t.creator} · v{t.version}</Text>
        </View>
        <IconButton icon="close" label="Close" color={colors.smoke} onPress={() => close()} />
      </View>
      {items.filter(Boolean).map((it) => {
        const i = it!;
        return (
          <Pressable
            key={i.title}
            accessibilityRole="button"
            onPress={i.onPress}
            style={({ pressed }) => ({ minHeight: 52, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 16, borderTopWidth: i.divider ? 1 : 0, borderTopColor: colors.line, opacity: pressed ? 0.7 : 1 })}
          >
            <Icon name={i.icon} color={colors.paper} />
            <View>
              <Text style={{ fontFamily: fonts.body, fontSize: 16, lineHeight: 21, color: colors.paper }}>{i.title}</Text>
              {i.note ? <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 17, color: colors.smoke }}>{i.note}</Text> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
