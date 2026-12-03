import React, { useRef, useState } from 'react';
import { LayoutChangeEvent, PanResponder, View } from 'react-native';
import { colors } from '@/theme';
import { fmtTime } from '@/data';
import { Mono } from './ui';

/** Seek bar with a draggable white knob and mono times underneath. */
export function SeekBar({ position, duration, onSeek, showTimes = true }: { position: number; duration: number; onSeek: (s: number) => void; showTimes?: boolean }) {
  const [w, setW] = useState(1);
  const [drag, setDrag] = useState<number | null>(null);
  const wRef = useRef(1);
  const startX = useRef(0);
  const latest = useRef({ onSeek, duration });
  latest.current = { onSeek, duration };

  const toSec = (x: number) => Math.max(0, Math.min(1, x / wRef.current)) * latest.current.duration;

  const pan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderGrant: (e) => {
        startX.current = e.nativeEvent.locationX;
        setDrag(toSec(startX.current));
      },
      onPanResponderMove: (_, g) => setDrag(toSec(startX.current + g.dx)),
      onPanResponderRelease: (_, g) => {
        latest.current.onSeek(toSec(startX.current + g.dx));
        setDrag(null);
      },
    }),
  ).current;

  const shown = drag ?? position;
  const pct = duration ? shown / duration : 0;

  return (
    <View>
      <View
        {...pan.panHandlers}
        accessibilityRole="adjustable"
        accessibilityLabel="Seek"
        accessibilityValue={{ text: `${fmtTime(shown)} of ${fmtTime(duration)}` }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) => onSeek(position + (e.nativeEvent.actionName === 'increment' ? 10 : -10))}
        onLayout={(e: LayoutChangeEvent) => {
          wRef.current = e.nativeEvent.layout.width;
          setW(e.nativeEvent.layout.width);
        }}
        style={{ height: 24, justifyContent: 'center' }}
      >
        <View pointerEvents="none" style={{ height: 3, borderRadius: 2, backgroundColor: colors.line }}>
          <View style={{ width: pct * w, height: 3, borderRadius: 2, backgroundColor: colors.lime }} />
          <View style={{ position: 'absolute', left: pct * w - 6.5, top: -5, width: 13, height: 13, borderRadius: 7, backgroundColor: colors.paper }} />
        </View>
      </View>
      {showTimes ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Mono>{fmtTime(shown)}</Mono>
          <Mono>{fmtTime(duration)}</Mono>
        </View>
      ) : null}
    </View>
  );
}
