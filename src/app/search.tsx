import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { TrackRow } from '@/components/TrackRow';
import { Avatar, Caption, Kicker, TextTabs } from '@/components/ui';
import { creators, searchSongs, tracks, fmtCount } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const FILTERS = ['All', 'Songs', 'Creators', 'Tags'] as const;
type Filter = (typeof FILTERS)[number];
const TAGS = ['rain', 'lofi', 'monsoon', 'piano', 'study', 'night drive'];

/** Search songs, creators and tags. Swipe a song left for options. */
export default function SearchScreen() {
  const app = useApp();
  const [q, setQ] = useState('rain');
  const [filter, setFilter] = useState<Filter>('All');
  const [followed, setFollowed] = useState<Set<string>>(new Set());

  const needle = q.trim().toLowerCase();
  const songs = useMemo(() => {
    if (!needle) return searchSongs;
    const fromCatalog = tracks
      .filter((t) => t.title.toLowerCase().includes(needle) || t.creator.toLowerCase().includes(needle) || t.tags.some((g) => g.includes(needle)))
      .map((t) => ({ id: t.id, title: t.title, creator: t.creator, version: t.version, duration: t.duration, cover: t.cover }));
    const seeded = searchSongs.filter((s) => s.title.toLowerCase().includes(needle) || s.creator.toLowerCase().includes(needle));
    const seen = new Set<string>();
    return [...seeded, ...fromCatalog].filter((s) => (seen.has(s.title) ? false : (seen.add(s.title), true)));
  }, [needle]);
  // Dummy relevance: "rain" also surfaces the two rain-music creators from the design.
  const people = creators.filter(
    (c) => !needle || c.name.toLowerCase().includes(needle) || c.handle.includes(needle) || ('rain'.startsWith(needle) && ['rainmaker', 'dilan'].includes(c.id)),
  );
  const tags = TAGS.filter((t) => !needle || t.includes(needle));

  const playSong = (title: string) => {
    const match = tracks.find((t) => t.title === title) ?? tracks[5];
    app.play(match.id, `Search · ${q}`);
    router.push('/player');
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 8, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View style={{ flex: 1, height: 48, borderRadius: 24, backgroundColor: colors.graphite2, paddingLeft: 14, paddingRight: 6, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name="search" size={20} color={colors.smoke} />
          <TextInput
            autoFocus
            accessibilityLabel="Search songs, creators, tags"
            placeholder="Search songs, creators, tags"
            placeholderTextColor={colors.smoke}
            value={q}
            onChangeText={setQ}
            returnKeyType="search"
            style={{ flex: 1, height: 44, color: colors.paper, fontFamily: fonts.body, fontSize: 16 }}
          />
          {q ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Clear" onPress={() => setQ('')} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="close" size={18} color={colors.smoke} />
            </Pressable>
          ) : null}
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={{ height: 44, justifyContent: 'center', paddingHorizontal: 6 }}>
          <Text style={{ fontFamily: fonts.medium, fontSize: 15, color: colors.paper }}>Cancel</Text>
        </Pressable>
      </View>

      <View style={{ paddingHorizontal: 24, marginTop: 8 }}>
        <TextTabs tabs={FILTERS} value={filter} onChange={setFilter} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }} keyboardShouldPersistTaps="handled">
        {(filter === 'All' || filter === 'Songs') && (
          <View style={{ marginTop: 8, borderRadius: 28, backgroundColor: colors.graphite, paddingHorizontal: 8, paddingTop: 14, paddingBottom: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingHorizontal: 8, paddingBottom: 6 }}>
              <Kicker color={colors.paper}>Songs</Kicker>
              <Caption style={{ fontSize: 12 }}>Swipe a song left for options</Caption>
            </View>
            {songs.length ? (
              songs.map((s, i) => (
                <TrackRow
                  key={s.id}
                  first={i === 0}
                  title={s.title}
                  meta={`Song · ${s.creator}`}
                  version={s.version}
                  duration={s.duration}
                  cover={s.cover}
                  onPress={() => playSong(s.title)}
                  actions={[
                    { label: 'Queue', icon: 'queue', onPress: () => app.showToast('Added to queue.') },
                    { label: 'Play next', icon: 'playNext', onPress: () => app.showToast(`${s.title} plays next.`) },
                    { label: 'Playlist', icon: 'addPlaylist', tone: 'lime', onPress: () => router.push({ pathname: '/sheets/add-to-playlist', params: { id: tracks.find((t) => t.title === s.title)?.id ?? 't6' } }) },
                  ]}
                />
              ))
            ) : (
              <View style={{ padding: 24, alignItems: 'center', gap: 4 }}>
                <Text style={{ fontFamily: fonts.semibold, fontSize: 16, color: colors.paper }}>No songs found</Text>
                <Caption>Try another word, a mood or a creator.</Caption>
              </View>
            )}
          </View>
        )}

        {(filter === 'All' || filter === 'Creators') && people.length > 0 && (
          <View style={{ marginTop: 12, borderRadius: 28, backgroundColor: colors.graphite, paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 }}>
            <Kicker color={colors.paper} style={{ paddingBottom: 6 }}>Creators</Kicker>
            {(filter === 'All' ? people.slice(0, 2) : people).map((c, i) => {
              const on = followed.has(c.id);
              return (
                <View key={c.id} style={{ height: 60, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: i ? 1 : 0, borderTopColor: colors.graphite2 }}>
                  <Avatar initials={c.initials} size={40} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: fonts.medium, fontSize: 16, color: colors.paper }}>{c.name}</Text>
                    <Caption>{c.handle} · {fmtCount(c.followers + (on ? 1 : 0))} followers</Caption>
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: on }}
                    onPress={() => setFollowed((s) => { const n = new Set(s); n.has(c.id) ? n.delete(c.id) : n.add(c.id); return n; })}
                    style={{ height: 36, paddingHorizontal: 16, borderRadius: 18, backgroundColor: on ? 'transparent' : colors.paper, borderWidth: 1, borderColor: on ? colors.line : colors.paper, justifyContent: 'center' }}
                  >
                    <Text style={{ fontFamily: fonts.semibold, fontSize: 14, color: on ? colors.paper : colors.ink }}>{on ? 'Following' : 'Follow'}</Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        )}

        {(filter === 'All' || filter === 'Tags') && tags.length > 0 && (
          <View style={{ marginTop: 12, paddingHorizontal: 8, gap: 8 }}>
            <Kicker color={colors.paper}>Tags</Kicker>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {tags.map((t) => (
                <Pressable key={t} accessibilityRole="button" onPress={() => setQ(t)} style={{ height: 32, paddingHorizontal: 14, borderRadius: 16, borderWidth: 1, borderColor: colors.line, justifyContent: 'center' }}>
                  <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.paper }}>#{t}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
