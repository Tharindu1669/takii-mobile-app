import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, ClipPath, Defs, G, Path, Rect } from 'react-native-svg';
import { colors, fonts } from '@/theme';

/**
 * takii wordmark: "tak" set in Inter Bold followed by the custom "ii" glyph
 * (two bars, a note-head dot and the lime flag). Drawn from the design's symbol.
 */
export function Logo({ size = 22, ink = colors.paper, paper = colors.ink, accent = colors.lime }: { size?: number; ink?: string; paper?: string; accent?: string }) {
  // The glyph's bars (y 10–23 of the 44-unit symbol) match the x-height.
  const unit = (size * 0.55) / 13;
  const glyphH = unit * 25;
  const glyphW = unit * 15;
  return (
    <View accessibilityRole="image" accessibilityLabel="takii" style={{ flexDirection: 'row', alignItems: 'flex-end', gap: size * 0.08 }}>
      <Text style={{ fontFamily: fonts.display, fontSize: size, lineHeight: size * 1.05, letterSpacing: -0.04 * size, color: ink }}>tak</Text>
      <Svg width={glyphW} height={glyphH} viewBox="0 -1 15 25" style={{ marginBottom: size * 0.21 - unit * 2 }}>
        <Defs>
          <ClipPath id="logoClip">
            <Rect x={0} y={-1} width={20} height={50} />
          </ClipPath>
        </Defs>
        <G clipPath="url(#logoClip)">
          <Circle cx={2.5} cy={4} r={4} fill={ink} />
          <Path d="M6.25 2.75L8.5 4L6.25 5.25Z" fill={ink} />
          <Path d="M2 4Q3.5 5.5 5 4" fill="none" strokeWidth={0.9} strokeLinecap="round" stroke={paper} />
        </G>
        <Rect x={0} y={10} width={5} height={13} fill={ink} />
        <Rect x={10} y={10} width={5} height={13} fill={ink} />
        <Path d="M10 0L15 4L10 8Z" fill={accent} />
      </Svg>
    </View>
  );
}
