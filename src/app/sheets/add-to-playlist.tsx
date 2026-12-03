import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { Cover } from '@/components/Cover';
import { Icon } from '@/components/Icon';
import { PrimaryButton } from '@/components/ui';
import { trackById } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Add to playlist: tick one or more. Toast: “Added”. */
export default function AddToPlaylistSheet() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const t = trackById(id ?? 't1');
  return (
    <Sheet title="Add to playlist" subtitle={<Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.smoke }}>{t.title} · {t.creator}</Text>}>
      <Body trackId={t.id} />
    </Sheet>
  );
}

function Body({ trackId }: { trackId: string }) {
  const { create } = useLocalSearchParams<{ create?: string }>();
  const app = useApp();
  const { close } = useSheet();
  const [naming, setNaming] = useState(create === '1');
  const [name, setName] = useState('');
  const before = useState(() => Object.fromEntries(Object.entries(app.playlistTracks).map(([k, v]) => [k, v.has(trackId)])))[0];

  const makeNew = () => {
    const n = name.trim();
    if (!n) return;
    const pid = app.createPlaylist(n);
    app.togglePlaylistTrack(pid, trackId);
    setName('');
    setNaming(false);
  };

  const done = () => {
    const added = app.playlists.filter((p) => app.playlistTracks[p.id]?.has(trackId) && !before[p.id]).length;
    close();
    if (added) app.showToast(added === 1 ? 'Added.' : `Added to ${added} playlists.`);
  };

  return (
    <View style={{ paddingHorizontal: 24, paddingTop: 12 }}>
      {naming ? (
        <View style={{ height: 68, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 48, height: 48, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.dim, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" color={colors.lime} />
          </View>
          <TextInput
            autoFocus
            accessibilityLabel="Playlist name"
            value={name}
            onChangeText={setName}
            onSubmitEditing={makeNew}
            placeholder="Name your playlist"
            placeholderTextColor={colors.smoke}
            returnKeyType="done"
            style={{ flex: 1, height: 44, fontFamily: fonts.body, fontSize: 16, color: colors.paper, borderBottomWidth: 1, borderBottomColor: colors.lime }}
          />
          <Pressable accessibilityRole="button" onPress={makeNew} style={{ height: 44, justifyContent: 'center', paddingHorizontal: 4 }}>
            <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.lime }}>Create</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable accessibilityRole="button" onPress={() => setNaming(true)} style={{ height: 68, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 48, height: 48, borderRadius: 12, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.dim, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" color={colors.lime} />
          </View>
          <Text style={{ fontFamily: fonts.medium, fontSize: 16, color: colors.paper }}>New playlist</Text>
        </Pressable>
      )}

      <ScrollView style={{ flexGrow: 0, maxHeight: 320 }}>
        {app.playlists.map((p) => {
          const on = !!app.playlistTracks[p.id]?.has(trackId);
          return (
            <Pressable
              key={p.id}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: on }}
              onPress={() => app.togglePlaylistTrack(p.id, trackId)}
              style={{ height: 68, flexDirection: 'row', alignItems: 'center', gap: 14, borderTopWidth: 1, borderTopColor: colors.line }}
            >
              <Cover variant={p.cover} size={48} radius={12} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: fonts.medium, fontSize: 16, color: colors.paper }}>{p.name}</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>{p.count + (app.playlistTracks[p.id]?.size ?? 0)} songs</Text>
              </View>
              <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: on ? 0 : 2, borderColor: colors.dim, backgroundColor: on ? colors.lime : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                {on ? <Icon name="check" size={14} color={colors.ink} strokeWidth={2.6} /> : null}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
      <PrimaryButton title="Done" onPress={done} style={{ marginTop: 16 }} />
    </View>
  );
}
