import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Cover } from '@/components/Cover';
import { Icon } from '@/components/Icon';
import { SeekBar } from '@/components/SeekBar';
import { IconButton, Title } from '@/components/ui';
import { about, lyrics, madeWith } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Full player. Swipe the cover left for lyrics; tap lyrics for full screen. */
export default function PlayerScreen() {
  const app = useApp();
  const t = app.current;
  const { width } = useWindowDimensions();
  const cw = Math.min(width, 480) - 48;
  const coverH = Math.round(cw * 0.88);
  const [page, setPage] = useState(0);
  const liked = app.liked.has(t.id);
  const lines = lyrics.sections.flatMap((s, si) => s.lines.map((l, li) => ({ l, chorus: si === 1 && li === 0 })));

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: colors.ink }}>
      <View style={{ height: 56, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton icon="down" label="Back to where you were" onPress={() => router.back()} />
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontFamily: fonts.body, fontSize: 11, lineHeight: 14, letterSpacing: 1.1, textTransform: 'uppercase', color: colors.smoke }}>Playing from</Text>
          <Text style={{ fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20, color: colors.paper }}>{app.playingFrom}</Text>
        </View>
        <IconButton icon="more" label="More options" onPress={() => router.push('/sheets/more')} />
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 12, paddingBottom: 16, alignSelf: 'center', width: cw + 48 }} showsVerticalScrollIndicator={false}>
        {/* Cover ⇄ lyrics pager */}
        <View>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / cw))}
            onScroll={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / cw))}
            scrollEventThrottle={64}
            style={{ width: cw, borderRadius: 28 }}
          >
            <View accessibilityRole="image" accessibilityLabel="Cover" style={{ width: cw, height: coverH, borderRadius: 28, overflow: 'hidden', backgroundColor: colors.line, justifyContent: 'center' }}>
              <Cover variant={t.cover} size={cw} radius={0} />
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Lyrics. Open them full screen"
              onPress={() => router.push('/lyrics')}
              style={{ width: cw, height: coverH, borderRadius: 28, backgroundColor: colors.graphite2, padding: 20, gap: 6, overflow: 'hidden' }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <Text style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: 1.1, color: colors.lime }}>LYRICS</Text>
                <Icon name="up" size={16} color={colors.smoke} />
              </View>
              {lines.map(({ l, chorus }) => (
                <Text key={l} style={chorus ? { fontFamily: fonts.display, fontSize: 20, lineHeight: 26, color: colors.paper } : { fontFamily: fonts.body, fontSize: 16, lineHeight: 22, color: colors.smoke }}>
                  {l}
                </Text>
              ))}
            </Pressable>
          </ScrollView>
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 12, flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
            {[0, 1].map((i) => (
              <View key={i} style={{ width: i === page ? 16 : 6, height: 6, borderRadius: 3, backgroundColor: i === page ? colors.paper : colors.dim }} />
            ))}
          </View>
        </View>

        {/* Title row */}
        <View style={{ marginTop: 18, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Title numberOfLines={1}>{t.title}</Title>
            <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.smoke }}>
              {t.creator} ·{' '}
              <Text accessibilityRole="link" onPress={() => router.push('/sheets/versions')} style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.lime }}>
                v{t.version} ›
              </Text>
            </Text>
          </View>
          <IconButton icon={liked ? 'heartFilled' : 'heart'} label={liked ? 'Unlike' : 'Like'} color={liked ? colors.lime : colors.paper} onPress={() => app.toggleLike(t.id)} />
        </View>

        {/* About, clamped */}
        <View style={{ marginTop: 10, alignItems: 'flex-start' }}>
          <Text numberOfLines={2} style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.smoke }}>{about}</Text>
          <Pressable accessibilityRole="button" onPress={() => router.push('/sheets/about')} style={{ height: 28, justifyContent: 'center' }} hitSlop={8}>
            <Text style={{ fontFamily: fonts.semibold, fontSize: 13, color: colors.paper }}>More</Text>
          </Pressable>
        </View>

        {/* Made with AI agents */}
        <View accessibilityLabel="Made with AI agents" style={{ marginTop: 4, flexDirection: 'row', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          <View style={{ marginRight: 2 }}>
            <Icon name="agents" size={16} color={colors.lime} strokeWidth={2.2} />
          </View>
          {madeWith.map((m) => (
            <View key={m.role} style={{ height: 28, paddingHorizontal: 9, borderRadius: 14, backgroundColor: colors.graphite2, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.6, textTransform: 'uppercase', color: colors.smoke }}>{m.role}</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.paper }}>{m.tool}</Text>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 18 }}>
          <SeekBar position={app.position} duration={t.duration} onSeek={app.seek} />
        </View>

        <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <IconButton icon="prev" label="Previous" size={56} iconSize={26} onPress={app.prev} />
          <IconButton icon={app.playing ? 'pause' : 'play'} label={app.playing ? 'Pause' : 'Play'} size={72} iconSize={30} bg={colors.lime} color={colors.ink} onPress={app.toggle} />
          <IconButton icon="next" label="Next" size={56} iconSize={26} onPress={app.next} />
        </View>
      </ScrollView>

      {/* Action capsule */}
      <View style={{ marginHorizontal: 16, marginBottom: 8, height: 56, borderRadius: 28, backgroundColor: colors.graphite, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }}>
        <IconButton icon="comment" label="Comments, 24" onPress={() => router.push('/sheets/comments')} />
        <IconButton icon="versions" label="Versions" onPress={() => router.push('/sheets/versions')} />
        <IconButton icon="refine" label="Refine this track" color={colors.lime} onPress={() => router.dismissTo('/refine')} />
        <IconButton icon="addPlaylist" label="Add to playlist" onPress={() => router.push({ pathname: '/sheets/add-to-playlist', params: { id: t.id } })} />
        <IconButton icon="share" label="Share" onPress={() => app.showToast('Link copied. Share it anywhere.')} />
      </View>
    </SafeAreaView>
  );
}
