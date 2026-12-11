import React from 'react';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomBar, Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

export interface CtaButtonProps {
  title: string;
  onPress?: () => void;
  href?: Href;
  /** ink (default) · oxblood · done (white with ink outline, after the action). */
  tone?: 'ink' | 'oxblood' | 'done';
  accessibilityLabel?: string;
}

/** The 54 pt pill call to action that sits in the 108 pt bottom bar of the hub tools. */
export function CtaButton({ title, onPress, href, tone = 'ink', accessibilityLabel }: CtaButtonProps) {
  const router = useRouter();
  const done = tone === 'done';
  return (
    <Press
      accessibilityLabel={accessibilityLabel ?? title.replace(' ✓', '').replace(' ›', '')}
      accessibilityRole={href ? 'link' : 'button'}
      onPress={() => {
        onPress?.();
        if (href) router.push(href);
      }}
      style={{ height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, backgroundColor: done ? color.paper : tone === 'oxblood' ? color.oxblood : color.ink, borderWidth: done ? 1 : 0, borderColor: color.ink }}
    >
      <Label letterSpacing={2} color={done ? color.ink : color.paper} numberOfLines={1} adjustsFontSizeToFit>
        {title}
      </Label>
    </Press>
  );
}

/** Bottom bar (hairline, 12 pt top, 16 pt sides, inset below) holding one CtaButton. */
export function CtaBar({ children }: { children: React.ReactNode }) {
  return <BottomBar style={{ paddingHorizontal: 16 }}>{children}</BottomBar>;
}

/** Full height of the CtaBar (12 pt + 54 pt button + bottom inset), for ScreenScroll's bottomBar. */
export function useCtaBarHeight() {
  const insets = useSafeAreaInsets();
  return 12 + 54 + Math.max(insets.bottom, 16);
}
