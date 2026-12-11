import React from 'react';
import Svg, { Path, Rect, Ellipse, Circle, G, Text as SvgText } from 'react-native-svg';
import { color } from '@/theme/tokens';
import { AngleName } from './AngleRing';

/**
 * The placeholder figure the design uses in place of sample photos
 * (/_blob/ images are not included). Jacket, trousers, shoes and a head,
 * turned to one of the six angles. Replace with real media when it loads.
 */
type Pose = { legs: string; shoes: string; arms: string; stool?: string; up?: number };

const STAND: Pose = {
  legs: 'M62 240 L100 240 L94 452 L62 452 Z M100 240 L138 240 L138 452 L106 452 Z',
  shoes: 'M58 452 h38 v8 h-40 Z M104 452 h38 v8 h-38 Z',
  arms: 'M66 78 L52 232 L64 236 L80 120 Z M134 78 L148 232 L136 236 L120 120 Z',
};
const WALK: Pose = {
  legs: 'M62 240 L100 240 L70 448 L48 444 Z M100 240 L138 240 L158 444 L134 450 Z',
  shoes: 'M38 444 h32 v8 h-34 Z M130 448 h34 v8 h-32 Z',
  arms: 'M66 78 L42 220 L54 226 L80 120 Z M134 78 L154 226 L142 230 L120 120 Z',
};
/** Seated on a white stool, upper body lowered 48 (design/Angles.dc.html POSE.sit). */
const SIT: Pose = {
  legs: 'M58 286 L150 290 L156 330 L130 330 L126 452 L106 452 L108 330 L58 330 Z M128 310 L156 310 L150 452 L130 452 Z',
  shoes: 'M100 452 h28 v8 h-30 Z M126 452 h32 v8 h-32 Z',
  arms: 'M66 78 L60 230 L72 232 L80 120 Z M134 78 L150 220 L138 226 L120 120 Z',
  stool: 'M46 330 h70 v6 h-70 Z M54 336 L48 458 L53 458 L60 336 Z M102 336 L110 458 L115 458 L108 336 Z',
  up: 48,
};
const circle = (x: number, y: number) => `M${x - 6} ${y} a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0`;
const HANDS = {
  stand: circle(58, 242) + ' ' + circle(142, 242),
  walk: circle(48, 232) + ' ' + circle(148, 238),
  sit: circle(66, 240) + ' ' + circle(144, 230),
};

export interface FigureProps {
  angle?: AngleName | 'Side';
  height?: number;
  jacket?: string;
  trouser?: string;
  shirt?: string;
  skin?: string;
  shoe?: string;
  /**
   * Draw the Sit angle as the seated pose on a white stool (design/Angles, Clips,
   * VideoEdit). Without it Sit is the standing figure squashed to 90 %, as the
   * feed and Search tiles draw it.
   */
  seated?: boolean;
  /** Draw the hands (skin circles at the cuffs), as the hero figures do. */
  hands?: boolean;
  /** Hair color; omit for no hair. The hero figures use #141210. */
  hair?: string;
  /** Outline on the Sit pose's stool (the large figure: #BDBDB8; thumbnails: none). */
  stoolStroke?: string;
}

export function Figure({ angle = 'Front', height = 300, jacket = color.sand, trouser = color.sand, shirt = color.figureCloth, skin = color.figureSkin, shoe = color.figureShoe, seated, hands, hair, stoolStroke }: FigureProps) {
  const sit = angle === 'Sit' && seated;
  const pose = angle === 'Walk' ? WALK : sit ? SIT : STAND;
  const hand = angle === 'Walk' ? HANDS.walk : sit ? HANDS.sit : HANDS.stand;
  const width = (height * 200) / 480;
  // Transform origin 50% 90% (x=100, y=432) as in the design's CSS.
  const t = (() => {
    switch (angle) {
      case '3/4':
        return { scaleX: 0.78, scaleY: 1, rotation: 0, x: 0 };
      case 'Side':
        return { scaleX: 0.55, scaleY: 1, rotation: 0, x: 0 };
      case 'Back':
        return { scaleX: -1, scaleY: 1, rotation: 0, x: 0 };
      case 'Sit':
        return sit ? { scaleX: 1, scaleY: 1, rotation: 0, x: 0 } : { scaleX: 1, scaleY: 0.9, rotation: 0, x: 0 };
      case 'Walk':
        return { scaleX: 1, scaleY: 1, rotation: -3, x: -10 };
      case 'Detail':
        return { scaleX: 2.3, scaleY: 2.3, rotation: 0, x: 0, originY: 43 };
      default:
        return { scaleX: 1, scaleY: 1, rotation: 0, x: 0 };
    }
  })();
  const vee = angle === 'Back' ? jacket : shirt;
  return (
    <Svg width={width} height={height} viewBox="0 0 200 480" aria-hidden>
      <G transform={`translate(${t.x} 0) translate(100 ${t.originY ?? 432}) rotate(${t.rotation}) scale(${t.scaleX} ${t.scaleY}) translate(-100 ${-(t.originY ?? 432)})`}>
        {pose.stool ? <Path d={pose.stool} fill="#F4F4F2" stroke={stoolStroke} strokeWidth={stoolStroke ? 1 : 0} /> : null}
        <Path d={pose.legs} fill={trouser} />
        <Path d={pose.shoes} fill={shoe} />
        <G transform={`translate(0 ${pose.up ?? 0})`}>
          <Rect x="93" y="48" width="14" height="20" fill={skin} />
          <Path d="M84 58 Q100 52 116 58 L118 92 L82 92 Z" fill={shirt} />
          <Path d="M66 76 Q100 64 134 76 L144 252 L56 252 Z" fill={jacket} />
          <Path d="M88 74 L100 150 L112 74 Z" fill={vee} />
          <Path d={pose.arms} fill={jacket} />
          {hands ? <Path d={hand} fill={skin} /> : null}
          <Ellipse cx="100" cy="34" rx="14" ry="17" fill={skin} />
          {hair ? <Path d="M85 30 Q86 13 100 13 Q115 13 115 30 Q110 21 100 21 Q90 21 85 30 Z" fill={hair} /> : null}
        </G>
      </G>
    </Svg>
  );
}

/** Initials avatar: 32 pt circle with 11 pt semibold initials (or custom size/colors). */
export function Avatar({ initials, size = 32, bg = color.paper, fg = color.ink, weight = 400 }: { initials: string; size?: number; bg?: string; fg?: string; weight?: 300 | 400 | 500 | 600 }) {
  const family = weight === 300 ? 'Jost_300Light' : weight === 500 ? 'Jost_500Medium' : weight === 600 ? 'Jost_600SemiBold' : 'Jost_400Regular';
  return (
    <Svg width={size} height={size} aria-hidden>
      <Circle cx={size / 2} cy={size / 2} r={size / 2} fill={bg} />
      <SvgText x={size / 2} y={size / 2 + size * 0.13} textAnchor="middle" fontSize={Math.max(11, size * 0.34)} fontFamily={family} fill={fg}>
        {initials}
      </SvgText>
    </Svg>
  );
}
