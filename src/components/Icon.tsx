import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors } from '@/theme';

/**
 * Stroke icons from the takii design (24 × 24 grid, 1.8 stroke, round caps).
 * Paths are copied from the design canvas; a few extras follow the same style.
 */
export type IconName =
  | 'search' | 'playlists' | 'heart' | 'heartFilled' | 'comment' | 'versions'
  | 'prev' | 'next' | 'play' | 'pause' | 'close' | 'plus' | 'send'
  | 'back' | 'down' | 'up' | 'right' | 'more' | 'agents' | 'refine'
  | 'addPlaylist' | 'share' | 'home' | 'user' | 'edit' | 'check' | 'wave'
  | 'stop' | 'download' | 'queue' | 'playNext' | 'info' | 'minus' | 'flag' | 'trash';

type Props = { name: IconName; size?: number; color?: string; strokeWidth?: number };

export function Icon({ name, size = 22, color = colors.paper, strokeWidth = 1.8 }: Props) {
  const p = { stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  const f = { ...p, fill: color };
  let body: React.ReactNode;
  switch (name) {
    case 'search': body = <><Circle cx={11} cy={11} r={7} {...p} /><Path d="m20 20-3.5-3.5" {...p} /></>; break;
    case 'playlists': body = <><Path d="M4 4v16M9 4v16" {...p} /><Path d="m14 4.5 5 15" {...p} /></>; break;
    case 'heart': body = <Path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z" {...p} />; break;
    case 'heartFilled': body = <Path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z" {...f} />; break;
    case 'comment': body = <Path d="M4 5h16v11H9l-5 4z" {...p} />; break;
    case 'versions': body = <><Path d="m12 3 9 5-9 5-9-5z" {...p} /><Path d="m3 13 9 5 9-5" {...p} /></>; break;
    case 'prev': body = <><Path d="M19 5v14L9 12z" {...f} /><Path d="M6 5v14" {...p} /></>; break;
    case 'next': body = <><Path d="M5 5v14l10-7z" {...f} /><Path d="M18 5v14" {...p} /></>; break;
    case 'play': body = <Path d="M7 4.5v15l12.5-7.5z" {...f} />; break;
    case 'pause': body = <Path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" {...f} />; break;
    case 'close': body = <Path d="M6 6l12 12M18 6 6 18" {...p} />; break;
    case 'plus': body = <Path d="M12 5v14M5 12h14" {...p} />; break;
    case 'send': body = <Path d="M4 12 20 4l-6 16-3-7z" {...p} />; break;
    case 'back': body = <Path d="m15 6-6 6 6 6" {...p} />; break;
    case 'down': body = <Path d="m6 9 6 6 6-6" {...p} />; break;
    case 'up': body = <Path d="m6 15 6-6 6 6" {...p} />; break;
    case 'right': body = <Path d="m9 6 6 6-6 6" {...p} />; break;
    case 'more': body = <><Circle cx={5} cy={12} r={1.2} {...f} /><Circle cx={12} cy={12} r={1.2} {...f} /><Circle cx={19} cy={12} r={1.2} {...f} /></>; break;
    case 'agents': body = <Path d="M12 3v6M12 15v6M3 12h6M15 12h6" {...p} />; break;
    case 'refine': body = <><Path d="M4 7h10M18 7h2M4 17h4M12 17h8" {...p} /><Circle cx={16} cy={7} r={2} {...p} /><Circle cx={10} cy={17} r={2} {...p} /></>; break;
    case 'addPlaylist': body = <><Path d="M4 6h11M4 12h11M4 18h7" {...p} /><Path d="M18 14v8M14 18h8" {...p} /></>; break;
    case 'share': body = <><Path d="M12 15V3M7 8l5-5 5 5" {...p} /><Path d="M5 13v7h14v-7" {...p} /></>; break;
    case 'home': body = <Path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" {...p} />; break;
    case 'user': body = <><Circle cx={12} cy={8} r={4} {...p} /><Path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" {...p} /></>; break;
    case 'edit': body = <><Path d="M4 20h4L19 9l-4-4L4 16z" {...p} /><Path d="m13.5 6.5 4 4" {...p} /></>; break;
    case 'check': body = <Path d="m5 12 5 5 9-10" {...p} />; break;
    case 'wave': body = <Path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10" {...p} />; break;
    case 'stop': body = <Rect x={6} y={6} width={12} height={12} rx={2} {...f} />; break;
    case 'download': body = <><Path d="M12 4v11M7 10l5 5 5-5" {...p} /><Path d="M5 20h14" {...p} /></>; break;
    case 'queue': body = <Path d="M4 6h16M4 12h16M4 18h10" {...p} />; break;
    case 'playNext': body = <><Path d="M4 6h10M4 12h10M4 18h6" {...p} /><Path d="M16 14l5 3-5 3z" {...f} /></>; break;
    case 'info': body = <><Circle cx={12} cy={12} r={9} {...p} /><Path d="M12 11v6M12 7.5v.01" {...p} /></>; break;
    case 'minus': body = <><Circle cx={12} cy={12} r={9} {...p} /><Path d="M8 12h8" {...p} /></>; break;
    case 'flag': body = <Path d="M5 21V4h11l-2 4 2 4H5" {...p} />; break;
    case 'trash': body = <Path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" {...p} />; break;
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false} pointerEvents="none">
      {body}
    </Svg>
  );
}
