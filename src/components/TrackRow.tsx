import React, { useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import ReanimatedSwipeable, { SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import { colors, fonts } from '@/theme';
import type { CoverVariant } from '@/data';
import { fmtTime } from '@/data';
import { Cover } from './Cover';
import { Icon, IconName } from './Icon';

export type SwipeAction = { label: string; icon: IconName; onPress: () => void; tone?: 'lime' | 'plain' | 'danger' };

/**
 * Track row: square cover, title, meta (with lime version tag), mono time.
 * Swipe left to reveal quick actions.
 */
export function TrackRow({
  title, meta, version, duration, cover, onPress, leading, actions, active, metaAccent, first,
}: {
  title: string;
  meta: string;
  version?: number;
  duration?: number;
  cover: CoverVariant;
  onPress?: () => void;
  leading?: React.ReactNode;
  actions?: SwipeAction[];
  active?: boolean;
  /** A lime prefix in the meta line, e.g. "new v3". */
  metaAccent?: string;
  first?: boolean;
}) {
  const ref = useRef<SwipeableMethods>(null);
  const showVersion = version !== undefined && version > 1;

  const row = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${meta}${showVersion ? `, version ${version}` : ''}`}
      onPress={onPress}
      style={({ pressed }) => ({
        height: 58, flexDirection: 'row', alignItems: 'center', gap: 14,
        borderTopWidth: first ? 0 : 1, borderTopColor: colors.graphite2,
        backgroundColor: colors.graphite, opacity: pressed ? 0.75 : 1,
      })}
    >
      {leading}
      <Cover variant={cover} size={44} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text numberOfLines={1} style={{ fontFamily: fonts.medium, fontSize: 16, lineHeight: 21, color: active ? colors.lime : colors.paper }}>
          {title}
        </Text>
        <Text numberOfLines={1} style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 17, color: colors.smoke }}>
          {metaAccent ? <Text style={{ color: colors.lime }}>{metaAccent}</Text> : null}
          {metaAccent ? ' · ' : ''}
          {meta}
          {showVersion ? ' · ' : ''}
          {showVersion ? <Text style={{ color: colors.lime }}>v{version}</Text> : null}
        </Text>
      </View>
      {duration !== undefined ? <Text style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.smoke, paddingRight: 4 }}>{fmtTime(duration)}</Text> : null}
    </Pressable>
  );

  if (!actions?.length) return row;

  return (
    <ReanimatedSwipeable
      ref={ref}
      friction={1.6}
      rightThreshold={40}
      overshootRight={false}
      renderRightActions={() => (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 8 }}>
          {actions.map((a) => {
            const bg = a.tone === 'lime' ? colors.lime : colors.graphite2;
            const fg = a.tone === 'lime' ? colors.ink : a.tone === 'danger' ? '#FF8A7A' : colors.paper;
            return (
              <Pressable
                key={a.label}
                accessibilityRole="button"
                accessibilityLabel={a.label}
                onPress={() => {
                  ref.current?.close();
                  a.onPress();
                }}
                style={{ width: 64, height: 50, borderRadius: 14, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', gap: 2 }}
              >
                <Icon name={a.icon} size={18} color={fg} />
                <Text style={{ fontFamily: fonts.medium, fontSize: 11, color: fg }}>{a.label}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
    >
      {row}
    </ReanimatedSwipeable>
  );
}
