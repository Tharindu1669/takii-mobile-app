import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { Cover } from '@/components/Cover';
import { Icon } from '@/components/Icon';
import { IconButton } from '@/components/ui';
import { forYou } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Your playlists: Favourites first, then private playlists. */
export default function PlaylistsSheet() {
  return (
    <Sheet title="Your playlists">
      <Body />
    </Sheet>
  );
}

function Body() {
  const app = useApp();
  const { close } = useSheet();
  const favCount = 34 + app.liked.size;

  const playList = (name: string) => {
    app.play(forYou[Math.floor(Math.random() * forYou.length)], name);
    app.showToast(`Playing ${name}.`);
    close();
  };

  return (
    <View style={{ paddingHorizontal: 24, paddingTop: 12 }}>
      <ScrollView style={{ flexGrow: 0 }}>
        <Row
          art={
            <View style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="heartFilled" color={colors.ink} />
            </View>
          }
          title="Favourites"
          meta={`${favCount} songs you liked`}
          lime
          onPlay={() => playList('Favourites')}
        />
        {app.playlists.map((p) => (
          <Row
            key={p.id}
            art={<Cover variant={p.cover} size={48} radius={12} />}
            title={p.name}
            meta={`${p.count + (app.playlistTracks[p.id]?.size ?? 0)} songs · private`}
            onPlay={() => playList(p.name)}
          />
        ))}
      </ScrollView>
      <Pressable
        accessibilityRole="button"
        onPress={() => close(() => router.push({ pathname: '/sheets/add-to-playlist', params: { id: app.current.id, create: '1' } }))}
        style={{ marginTop: 12, height: 52, borderRadius: 26, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}
      >
        <Icon name="plus" size={18} color={colors.lime} />
        <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>New playlist</Text>
      </Pressable>
    </View>
  );
}

function Row({ art, title, meta, onPlay, lime }: { art: React.ReactNode; title: string; meta: string; onPlay: () => void; lime?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, height: 68, borderTopWidth: 1, borderTopColor: colors.line }}>
      {art}
      <Pressable accessibilityRole="button" style={{ flex: 1 }} onPress={onPlay}>
        <Text style={{ fontFamily: fonts.medium, fontSize: 16, lineHeight: 21, color: colors.paper }}>{title}</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 17, color: colors.smoke }}>{meta}</Text>
      </Pressable>
      <IconButton icon="play" iconSize={18} label={`Play ${title}`} bg={lime ? colors.lime : colors.graphite2} color={lime ? colors.ink : colors.paper} onPress={onPlay} />
    </View>
  );
}
