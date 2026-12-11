import React from 'react';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';
import { color } from '@/theme/tokens';

/**
 * Line icons traced from the design files (24-unit grid, stroke 1.4–1.8).
 * Icon-only buttons must get an accessibilityLabel on the Press, not here.
 */
export type IconName =
  | 'back'
  | 'chevronRight'
  | 'chevronDown'
  | 'arrowDown'
  | 'arrowRight'
  | 'close'
  | 'plus'
  | 'check'
  | 'search'
  | 'fire'
  | 'comment'
  | 'save'
  | 'share'
  | 'shareUp'
  | 'more'
  | 'bell'
  | 'bag'
  | 'flipCamera'
  | 'feed'
  | 'runway'
  | 'editorial'
  | 'me'
  | 'message'
  | 'camera'
  | 'lock'
  | 'eye'
  | 'eyeOff'
  | 'mute'
  | 'play'
  | 'pause'
  | 'info'
  | 'warning'
  | 'refresh'
  | 'heart'
  | 'link'
  | 'filter'
  | 'ruler'
  | 'star'
  | 'tag'
  | 'trash'
  | 'edit'
  | 'settings'
  | 'faceId';

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  /** Fill for the fire/heart shapes when "liked". */
  fill?: string;
}

export function Icon({ name, size = 20, color: c = color.ink, strokeWidth, fill = 'none' }: IconProps) {
  const sw = strokeWidth ?? 1.5;
  const common = { fill: 'none', stroke: c, strokeWidth: sw, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const body = (() => {
    switch (name) {
      case 'back':
        return <Path d="M15 5l-7 7 7 7" {...common} />;
      case 'chevronRight':
        return <Path d="M9 5l7 7-7 7" {...common} />;
      case 'chevronDown':
        return <Path d="M5 9l7 7 7-7" {...common} />;
      case 'arrowDown':
        return <Path d="M12 4v16M5 13l7 7 7-7" {...common} />;
      case 'arrowRight':
        return <Path d="M4 12h16M13 5l7 7-7 7" {...common} />;
      case 'close':
        return <Path d="M6 6l12 12M18 6L6 18" {...common} />;
      case 'plus':
        return <Path d="M12 5v14M5 12h14" {...common} />;
      case 'check':
        return <Path d="M5 12l5 5 9-10" {...common} />;
      case 'search':
        return (
          <G>
            <Circle cx="11" cy="11" r="6.5" {...common} />
            <Path d="M16 16l4.5 4.5" {...common} />
          </G>
        );
      case 'fire':
        return <Path d="M12 2c.8 3.6 5 6 5 11a5 5 0 01-10 0c0-2.2 1.2-3.8 2.4-4.8-.1 2 .8 3.1 1.8 3.4.1-3-.9-6.3.8-9.6z" fill={fill} stroke={c} strokeWidth={sw} strokeLinejoin="round" />;
      case 'heart':
        return <Path d="M12 20s-7-4.4-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.6-7 10-7 10z" fill={fill} stroke={c} strokeWidth={sw} strokeLinejoin="round" />;
      case 'comment':
        return <Path d="M4 5h16v11H9l-5 4z" {...common} />;
      case 'save':
        return <Path d="M6 3h12v18l-6-4-6 4z" fill={fill} stroke={c} strokeWidth={sw} strokeLinejoin="round" />;
      case 'share':
        return <Path d="M4 12l16-8-6 16-3-6z" {...common} />;
      case 'shareUp':
        return <Path d="M12 15V4M8 8l4-4 4 4M5 12v7h14v-7" {...common} />;
      case 'more':
        return (
          <G fill={c}>
            <Circle cx="5" cy="12" r="1.6" />
            <Circle cx="12" cy="12" r="1.6" />
            <Circle cx="19" cy="12" r="1.6" />
          </G>
        );
      case 'bell':
        return <Path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20a2 2 0 004 0" {...common} />;
      case 'bag':
        return (
          <G>
            <Path d="M5 8h14l-1 13H6z" {...common} />
            <Path d="M9 8V6a3 3 0 016 0v2" {...common} />
          </G>
        );
      case 'flipCamera':
        return (
          <G>
            <Path d="M4 9a8 8 0 0114-3l2 2" {...common} />
            <Path d="M20 4v4h-4" {...common} />
            <Path d="M20 15a8 8 0 01-14 3l-2-2" {...common} />
            <Path d="M4 20v-4h4" {...common} />
          </G>
        );
      case 'feed':
        return (
          <G>
            <Rect x="4" y="4" width="7" height="9" rx="1.5" {...common} />
            <Rect x="13" y="4" width="7" height="5" rx="1.5" {...common} />
            <Rect x="13" y="11" width="7" height="9" rx="1.5" {...common} />
            <Rect x="4" y="15" width="7" height="5" rx="1.5" {...common} />
          </G>
        );
      case 'runway':
        return (
          <G>
            <Path d="M9 21l3-18 3 18" {...common} />
            <Path d="M7.5 14h9" {...common} />
            <Circle cx="12" cy="3.5" r=".5" {...common} />
          </G>
        );
      case 'editorial':
        return (
          <G>
            <Path d="M5 4h10l4 4v12H5z" {...common} />
            <Path d="M9 11h6M9 15h6" {...common} />
          </G>
        );
      case 'me':
        return (
          <G>
            <Circle cx="12" cy="8" r="4" {...common} />
            <Path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" {...common} />
          </G>
        );
      case 'message':
        return <Path d="M4 6h16v10H10l-4 3v-3H4z" {...common} />;
      case 'camera':
        return (
          <G>
            <Path d="M4 8h3l2-3h6l2 3h3v11H4z" {...common} />
            <Circle cx="12" cy="13" r="3.5" {...common} />
          </G>
        );
      case 'lock':
        return (
          <G>
            <Rect x="5" y="10" width="14" height="10" rx="2" {...common} />
            <Path d="M8 10V7a4 4 0 018 0v3" {...common} />
          </G>
        );
      case 'eye':
        return (
          <G>
            <Path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" {...common} />
            <Circle cx="12" cy="12" r="3" {...common} />
          </G>
        );
      case 'eyeOff':
        return (
          <G>
            <Path d="M3 3l18 18M10 6.5A10 10 0 0122 12s-1.5 2.6-4 4.5M6 7.5C3.6 9.3 2 12 2 12s4 7 10 7c1.4 0 2.7-.3 3.8-.8" {...common} />
          </G>
        );
      case 'mute':
        return <Path d="M4 10v4h3l4 4V6L7 10zM16 9l5 5M21 9l-5 5" {...common} />;
      case 'play':
        return <Path d="M8 5v14l11-7z" fill={fill === 'none' ? c : fill} stroke={c} strokeWidth={sw} strokeLinejoin="round" />;
      case 'pause':
        return <Path d="M8 5v14M16 5v14" {...common} strokeWidth={sw + 1} />;
      case 'info':
        return (
          <G>
            <Circle cx="12" cy="12" r="9" {...common} />
            <Path d="M12 11v5M12 8v.5" {...common} />
          </G>
        );
      case 'warning':
        return <Path d="M12 3l10 18H2zM12 10v5M12 18v.5" {...common} />;
      case 'refresh':
        return <Path d="M20 12a8 8 0 11-2.3-5.7M20 4v5h-5" {...common} />;
      case 'link':
        return <Path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" {...common} />;
      case 'filter':
        return <Path d="M4 6h16M7 12h10M10 18h4" {...common} />;
      case 'ruler':
        return <Path d="M3 17L17 3l4 4L7 21zM8 16l2 2M11 13l2 2M14 10l2 2" {...common} />;
      case 'star':
        return <Path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5 6.4 20.4l1.1-6.3L3 9.7l6.2-.9z" fill={fill} stroke={c} strokeWidth={sw} strokeLinejoin="round" />;
      case 'tag':
        return <Path d="M3 12V4h8l10 10-8 8zM7.5 7.5h.5" {...common} />;
      case 'trash':
        return <Path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" {...common} />;
      case 'edit':
        return <Path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3" {...common} />;
      case 'settings':
        return (
          <G>
            <Circle cx="12" cy="12" r="3" {...common} />
            <Path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" {...common} />
          </G>
        );
      case 'faceId':
        return (
          <G>
            <Path d="M4 9V5h4M16 5h4v4M4 15v4h4M16 19h4v-4" {...common} />
            <Path d="M9 10v1M15 10v1M12 10v4h-1M9 15.5c1.5 1.3 4.5 1.3 6 0" {...common} />
          </G>
        );
    }
  })();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      {body}
    </Svg>
  );
}
