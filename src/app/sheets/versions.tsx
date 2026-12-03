import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Sheet, useSheet } from '@/components/Sheet';
import { Cover } from '@/components/Cover';
import { IconButton } from '@/components/ui';
import { versions } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

/** Versions timeline. Each version was shaped by listener comments. */
export default function VersionsSheet() {
  return (
    <Sheet
      height={700}
      title="Versions"
      subtitle={<Text style={{ marginTop: 4, fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.smoke }}>Late night notes · each version was shaped by listener comments.</Text>}
    >
      <Body />
    </Sheet>
  );
}

function Body() {
  const app = useApp();
  const { close } = useSheet();
  const [playingV, setPlayingV] = useState(3);

  return (
    <>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingTop: 21, paddingLeft: 24, paddingRight: 16, paddingBottom: 4 }}>
        {versions.map((v, i) => {
          const on = playingV === v.v && app.playing;
          const last = i === versions.length - 1;
          return (
            <View key={v.v} style={{ flexDirection: 'row', gap: 16, paddingBottom: 20 }}>
              {!last ? <View style={{ position: 'absolute', left: 6, top: 22, bottom: 0, width: 2, backgroundColor: colors.line }} /> : null}
              <View style={{ paddingTop: 6 }}>
                {v.current ? (
                  <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: colors.lime, shadowColor: colors.lime, shadowOpacity: 0.4, shadowRadius: 4, borderWidth: 0 }} />
                ) : (
                  <View style={{ width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: colors.dim, backgroundColor: colors.graphite }} />
                )}
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Cover variant={v.cover} size={44} />
                    <View>
                      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
                        <Text style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 28, letterSpacing: -0.5, color: v.current ? colors.lime : colors.paper }}>v{v.v}</Text>
                        <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>{v.when}</Text>
                      </View>
                      <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.smoke }}>{v.summary}</Text>
                    </View>
                  </View>
                  <IconButton
                    icon={on ? 'pause' : 'play'}
                    iconSize={18}
                    label={`${on ? 'Pause' : 'Play'} v${v.v}`}
                    bg={on ? colors.lime : colors.graphite2}
                    color={on ? colors.ink : colors.paper}
                    onPress={() => {
                      if (playingV === v.v) app.toggle();
                      else {
                        setPlayingV(v.v);
                        if (!app.playing) app.toggle();
                        app.showToast(`Playing v${v.v}.`);
                      }
                    }}
                  />
                </View>
                <View style={{ marginTop: 8, flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
                  {v.changes.map((c) => (
                    <View key={c} style={{ height: 24, paddingHorizontal: 10, borderRadius: 12, backgroundColor: colors.graphite2, justifyContent: 'center' }}>
                      <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.paper }}>{c}</Text>
                    </View>
                  ))}
                </View>
                {v.quote ? (
                  <View style={{ marginTop: 10, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 14, backgroundColor: colors.ink, gap: 2 }}>
                    <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.paper }}>{v.quote}</Text>
                    <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.smoke }}>{v.quoteBy}</Text>
                    <Pressable accessibilityRole="link" onPress={() => close(() => router.push('/sheets/comments'))} style={{ marginTop: 4, alignSelf: 'flex-start' }} hitSlop={10}>
                      <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.lime }}>See the comments ›</Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            </View>
          );
        })}
      </ScrollView>
      <View style={{ paddingTop: 8 }}>
        <View style={{ marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 22, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.dim, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderStyle: 'dashed', borderColor: colors.lime }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.semibold, fontSize: 15, color: colors.paper }}>v4 is next</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.smoke }}>2 more people need to comment</Text>
          </View>
          <Pressable accessibilityRole="button" onPress={() => close(() => router.push('/sheets/comments'))} style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: colors.paper, justifyContent: 'center' }}>
            <Text style={{ fontFamily: fonts.semibold, fontSize: 14, color: colors.ink }}>Comment</Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}
