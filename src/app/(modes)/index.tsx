import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, NativeScrollEvent, NativeSyntheticEvent, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/AppHeader';
import { Cover } from '@/components/Cover';
import { TrackRow } from '@/components/TrackRow';
import { Chip, Display, IconButton, Kicker, TextTabs } from '@/components/ui';
import { Feed, creators, feeds, following, forYou, moods, newVersions, trackById, trending, fmtCount } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Listen: feeds (For you, Trending, New versions, Following) with the now-playing card. */
export default function ListenScreen() {
  const app = useApp();
  const [feed, setFeed] = useState<Feed>('For you');
  const [mood, setMood] = useState('Calm');
  const [hidden, setHidden] = useState<string[]>([]);
  const [collapsed, setCollapsed] = useState(false);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: collapsed ? 1 : 0, duration: 280, useNativeDriver: false }).start();
  }, [collapsed, anim]);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const want = e.nativeEvent.contentOffset.y > 12;
    if (want !== collapsed) setCollapsed(want);
  };

  const forYouList = useMemo(
    () =>
      forYou
        .map(trackById)
        .filter((t) => !hidden.includes(t.id))
        .filter((t) => mood === 'All' || t.mood === mood || mood === 'Calm'),
    [hidden, mood],
  );

  const playFrom = (id: string, from: string) => {
    app.play(id, from);
  };

  const swipeActions = (id: string) => [
    { label: 'Playlist', icon: 'addPlaylist' as const, onPress: () => router.push({ pathname: '/sheets/add-to-playlist', params: { id } }), tone: 'lime' as const },
    { label: 'Play next', icon: 'playNext' as const, onPress: () => { app.playNext(id); app.showToast(`${trackById(id).title} plays next.`); } },
    {
      label: 'Remove', icon: 'minus' as const, tone: 'danger' as const,
      onPress: () => {
        setHidden((h) => [...h, id]);
        app.showToast('Not interested. We will show less like this.', () => setHidden((h) => h.filter((x) => x !== id)));
      },
    },
  ];

  const t = app.current;
  const liked = app.liked.has(t.id);
  const cardH = anim.interpolate({ inputRange: [0, 1], outputRange: [144, 0] });
  const cardOpacity = anim.interpolate({ inputRange: [0, 0.6], outputRange: [1, 0], extrapolate: 'clamp' });
  const actOpacity = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const miniOpacity = anim;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <AppHeader />
      <Display style={{ marginLeft: 24, marginTop: 4 }}>Listen</Display>
      <View style={{ marginLeft: 24, marginTop: 6 }}>
        <TextTabs tabs={feeds} value={feed} onChange={(f) => { setFeed(f); setCollapsed(false); }} />
      </View>

      {/* Feed panel */}
      <View accessibilityLabel={feed} style={{ flex: 1, marginHorizontal: 16, marginTop: 8, borderRadius: 28, backgroundColor: colors.graphite, overflow: 'hidden', paddingTop: feed === 'For you' ? 16 : 8 }}>
        {feed === 'For you' ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel="Mood" contentContainerStyle={{ gap: 8, paddingHorizontal: 8, alignItems: 'center' }} style={{ flexGrow: 0, flexShrink: 0, height: 40, marginBottom: 4 }}>
            {moods.map((m) => (
              <Chip key={m} label={m} selected={m === mood} onPress={() => setMood(m)} />
            ))}
          </ScrollView>
        ) : null}

        <ScrollView onScroll={onScroll} scrollEventThrottle={32} contentContainerStyle={{ paddingHorizontal: 8, paddingBottom: 12 }} showsVerticalScrollIndicator={false}>
          {feed === 'For you' &&
            forYouList.map((tr, i) => (
              <TrackRow
                key={tr.id}
                first={i === 0}
                title={tr.title}
                meta={tr.creator}
                version={tr.version}
                duration={tr.duration}
                cover={tr.cover}
                active={tr.id === t.id}
                onPress={() => playFrom(tr.id, `For you · ${mood}`)}
                actions={swipeActions(tr.id)}
              />
            ))}

          {feed === 'Trending' &&
            trending.map((row, i) => {
              const tr = trackById(row.id);
              const ch = row.change;
              const chLabel = ch === null ? 'New' : ch === 0 ? '–' : ch > 0 ? `▲ ${ch}` : `▼ ${-ch}`;
              return (
                <TrackRow
                  key={tr.id}
                  first={i === 0}
                  title={tr.title}
                  meta={`${tr.creator} · ${fmtCount(tr.plays)} plays`}
                  duration={tr.duration}
                  cover={tr.cover}
                  active={tr.id === t.id}
                  onPress={() => playFrom(tr.id, 'Trending')}
                  actions={swipeActions(tr.id)}
                  leading={
                    <View style={{ width: 26, marginRight: -4, paddingLeft: 4 }}>
                      <Text style={{ fontFamily: fonts.display, fontSize: 17, lineHeight: 20, color: colors.paper }}>{i + 1}</Text>
                      <Text style={{ fontFamily: fonts.mono, fontSize: 10, lineHeight: 12, color: ch === null || (ch ?? 0) > 0 ? colors.lime : colors.smoke }}>{chLabel}</Text>
                    </View>
                  }
                />
              );
            })}

          {feed === 'New versions' &&
            newVersions.map((row, i) => {
              const tr = trackById(row.id);
              return (
                <TrackRow
                  key={tr.id}
                  first={i === 0}
                  title={tr.title}
                  metaAccent={row.note}
                  meta={`${tr.creator} · ${row.when}`}
                  duration={tr.duration}
                  cover={tr.cover}
                  active={tr.id === t.id}
                  onPress={() => playFrom(tr.id, 'New versions')}
                  actions={swipeActions(tr.id)}
                />
              );
            })}

          {feed === 'Following' &&
            following.map((group, gi) => {
              const c = creators.find((x) => x.id === group.creatorId)!;
              return (
                <View key={c.id}>
                  <View accessibilityRole="header" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: gi === 0 ? 4 : 18, paddingBottom: 8, paddingLeft: 4 }}>
                    <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: colors.line, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontFamily: fonts.semibold, fontSize: 11, color: colors.paper }}>{c.initials}</Text>
                    </View>
                    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
                      <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>{c.name}</Text>
                      <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.smoke }}>{c.handle}</Text>
                    </View>
                    <Pressable accessibilityRole="link" style={{ height: 44, justifyContent: 'center', paddingHorizontal: 4 }} onPress={() => app.showToast(`Creator profiles arrive with the API.`)}>
                      <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>Profile ›</Text>
                    </Pressable>
                  </View>
                  {group.items.map((it) => {
                    const tr = trackById(it.id);
                    const [accent, rest] = it.isNew ? it.label.split(' · ') : [undefined, it.label];
                    return (
                      <TrackRow
                        key={it.id}
                        title={tr.title}
                        metaAccent={accent}
                        meta={rest}
                        duration={tr.duration}
                        cover={tr.cover}
                        active={tr.id === t.id}
                        onPress={() => playFrom(tr.id, `Following · ${c.name}`)}
                      />
                    );
                  })}
                </View>
              );
            })}
        </ScrollView>
      </View>

      {/* Now playing card — tucks away when the list scrolls */}
      <Animated.View style={{ height: cardH, opacity: cardOpacity, overflow: 'hidden' }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Now playing: ${t.title} by ${t.creator}. Open the player`}
          onPress={() => router.push('/player')}
          style={{ marginTop: 12, marginHorizontal: 16, height: 132, borderRadius: 28, backgroundColor: colors.graphite, paddingVertical: 16, paddingHorizontal: 8, gap: 12 }}
        >
          <View style={{ height: 16, paddingTop: 7 }}>
            <View style={{ height: 2, backgroundColor: colors.line }}>
              <View style={{ width: `${(app.position / t.duration) * 100}%`, height: 2, backgroundColor: colors.lime }} />
            </View>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <Cover variant={t.cover} size={72} radius={18} />
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <Kicker color={colors.lime}>Now playing · v{t.version}</Kicker>
              <Text numberOfLines={1} style={{ fontFamily: fonts.display, fontSize: 20, lineHeight: 25, letterSpacing: -0.4, color: colors.paper }}>{t.title}</Text>
              <Text numberOfLines={1} style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.smoke }}>{t.creator}</Text>
            </View>
            <View style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <IconButton icon="up" label="Open the player" color={colors.smoke} onPress={() => router.push('/player')} />
            </View>
          </View>
        </Pressable>
      </Animated.View>

      {/* Control bar: actions ↔ mini player */}
      <View style={{ marginTop: 12, marginHorizontal: 16, height: 64, borderRadius: 32, backgroundColor: colors.graphite, paddingHorizontal: 2, flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1, height: 44 }}>
          <Animated.View pointerEvents={collapsed ? 'none' : 'auto'} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, flexDirection: 'row', gap: 2, opacity: actOpacity }}>
            <IconButton icon={liked ? 'heartFilled' : 'heart'} label={liked ? 'Unlike' : 'Like'} color={liked ? colors.lime : colors.paper} onPress={() => app.toggleLike(t.id)} />
            <IconButton icon="comment" label="Comments, 24" onPress={() => router.push('/sheets/comments')} />
            <IconButton icon="versions" label="Versions" onPress={() => router.push('/sheets/versions')} />
          </Animated.View>
          <Animated.View pointerEvents={collapsed ? 'auto' : 'none'} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, opacity: miniOpacity }}>
            <Pressable accessibilityRole="button" accessibilityLabel="Open the player" onPress={() => router.push('/player')} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 10 }}>
              <Cover variant={t.cover} size={36} />
              <Text numberOfLines={1} style={{ flex: 1, fontFamily: fonts.semibold, fontSize: 14, color: colors.paper }}>{t.title}</Text>
            </Pressable>
          </Animated.View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <IconButton icon="prev" label="Previous" iconSize={20} onPress={app.prev} />
          <IconButton icon={app.playing ? 'pause' : 'play'} label={app.playing ? 'Pause' : 'Play'} size={52} bg={colors.lime} color={colors.ink} onPress={app.toggle} />
          <IconButton icon="next" label="Next" iconSize={20} onPress={app.next} />
        </View>
      </View>
    </SafeAreaView>
  );
}
