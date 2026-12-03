import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Sheet } from '@/components/Sheet';
import { Icon } from '@/components/Icon';
import { Avatar, Chip, IconButton, TextTabs, Title } from '@/components/ui';
import { Comment, comments as seed, me, quickIdeas } from '@/data';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const SORTS = ['Top', 'Newest', 'Shaped versions'] as const;
type Sort = (typeof SORTS)[number];

/** Comments sheet. Comments shape the next version: 3 more people and the AI makes v4. */
export default function CommentsSheet() {
  const app = useApp();
  const [sort, setSort] = useState<Sort>('Top');
  const [list, setList] = useState<Comment[]>(seed);
  const [text, setText] = useState('');
  const mine = list.filter((c) => c.name === me.name).length;
  const filled = Math.min(3, 1 + mine);
  const need = 3 - filled;

  const shown =
    sort === 'Top' ? list : sort === 'Newest' ? [...list].reverse() : list.filter((c) => c.shaped);

  const post = (body: string) => {
    const b = body.trim();
    if (!b) return;
    setList((l) => [{ id: `c${Date.now()}`, name: me.name, initials: me.initials, when: 'now', text: b, likes: 0, avatar: 'plain' }, ...l]);
    setText('');
    setSort('Newest');
  };

  const toggleLike = (id: string) =>
    setList((l) => l.map((c) => (c.id === id ? { ...c, liked: !c.liked, likes: c.likes + (c.liked ? -1 : 1) } : c)));

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <Sheet
        height={724}
        title={
          <Title>
            Comments <Text style={{ fontFamily: fonts.mono, fontSize: 14, color: colors.smoke, letterSpacing: 0 }}>{list.length + 18}</Text>
          </Title>
        }
      >
        <View style={{ marginTop: 13, marginHorizontal: 24, gap: 8 }}>
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: i < filled ? colors.lime : colors.line }} />
            ))}
          </View>
          <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.smoke }}>
            Comments shape the next version.{' '}
            {need > 0 ? (
              <>
                <Text style={{ fontFamily: fonts.semibold, color: colors.paper }}>{need} more {need === 1 ? 'person' : 'people'}</Text> and the AI makes{' '}
                <Text style={{ color: colors.lime }}>v4</Text>.
              </>
            ) : (
              <>
                The AI is making <Text style={{ color: colors.lime }}>v4</Text> now.
              </>
            )}
          </Text>
        </View>

        <View style={{ marginTop: 8, marginHorizontal: 24 }}>
          <TextTabs tabs={SORTS} value={sort} onChange={setSort} size={14} />
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingLeft: 24, paddingRight: 8, paddingBottom: 8 }} keyboardShouldPersistTaps="handled">
          {shown.map((c) => (
            <View key={c.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingTop: 10, paddingLeft: c.reply ? 44 : 0 }}>
              <Avatar initials={c.initials} size={c.reply ? 28 : 32} tone={c.avatar ?? 'plain'} />
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' }}>
                  <Text style={{ fontFamily: fonts.semibold, fontSize: 13, lineHeight: 18, color: colors.paper }}>{c.name}</Text>
                  <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.smoke }}> · {c.when}</Text>
                  {c.shaped ? (
                    <View style={{ marginLeft: 6, borderWidth: 1, borderColor: colors.lime, borderRadius: 4, paddingHorizontal: 4 }}>
                      <Text style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: 0.6, color: colors.lime }}>{c.shaped}</Text>
                    </View>
                  ) : null}
                </View>
                <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.paper }}>{c.text}</Text>
                <Pressable accessibilityRole="button" onPress={() => setText(`@${c.name.split(' ')[0]} `)} style={{ alignSelf: 'flex-start', height: 32, justifyContent: 'center' }}>
                  <Text style={{ fontFamily: fonts.medium, fontSize: 13, color: colors.smoke }}>Reply</Text>
                </Pressable>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Like comment, ${c.likes} likes`}
                accessibilityState={{ selected: !!c.liked }}
                onPress={() => toggleLike(c.id)}
                style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', gap: 2 }}
              >
                <Icon name={c.liked ? 'heartFilled' : 'heart'} size={16} color={c.liked ? colors.lime : colors.smoke} />
                <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: c.liked ? colors.lime : colors.smoke }}>{c.likes}</Text>
              </Pressable>
            </View>
          ))}
          {shown.length === 0 ? <Text style={{ fontFamily: fonts.body, color: colors.smoke, paddingTop: 24 }}>No comments here yet.</Text> : null}
        </ScrollView>

        <View style={{ borderTopWidth: 1, borderTopColor: colors.line, paddingTop: 12, gap: 10 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel="Quick ideas" contentContainerStyle={{ gap: 8, paddingHorizontal: 24 }}>
            {quickIdeas.map((q) => (
              <Chip key={q} label={q} icon="plus" onPress={() => setText((t) => (t ? `${t}, ${q.toLowerCase()}` : q))} />
            ))}
          </ScrollView>
          <View style={{ marginHorizontal: 16, height: 52, paddingLeft: 16, paddingRight: 4, borderRadius: 26, backgroundColor: colors.ink, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <TextInput
              accessibilityLabel="Write a comment"
              value={text}
              onChangeText={setText}
              placeholder="Tell the AI what to change…"
              placeholderTextColor={colors.smoke}
              onSubmitEditing={() => post(text)}
              returnKeyType="send"
              style={{ flex: 1, height: 44, color: colors.paper, fontFamily: fonts.body, fontSize: 16 }}
            />
            <IconButton icon="send" label="Post comment" bg={colors.lime} color={colors.ink} onPress={() => { post(text); app.showToast('Posted. Thanks for shaping v4.'); }} />
          </View>
        </View>
      </Sheet>
    </KeyboardAvoidingView>
  );
}
