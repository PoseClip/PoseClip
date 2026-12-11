import React from 'react';
import { Href, useRouter } from 'expo-router';
import { Header, Button, Press } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { lookLabel, useDraftExtras } from './draftExtras';

export interface StepNext {
  title: string;
  href: Href;
  /** 'text' (default): 11 pt tracked uppercase link. 'pill': the 38 pt ink pill (Tag). */
  variant?: 'text' | 'pill';
  /** Gray text link, as "Skip" on AddSound. */
  muted?: boolean;
  onPress?: () => void;
}

export interface StepHeaderProps {
  /** Where Back goes (the design names the previous create screen). */
  backHref: Href;
  backLabel?: string;
  /** Center: the look number ("Look 08", default) or the POSECLIP wordmark. */
  center?: 'look' | 'wordmark';
  /** Right-side action in the 44 pt slot. */
  next?: StepNext;
}

/**
 * Header for the create flow: back to the previous step, the look number
 * tracked at 3 pt in the center (or the wordmark), and a Next/Skip slot on the right.
 */
export function StepHeader({ backHref, backLabel, center = 'look', next }: StepHeaderProps) {
  const router = useRouter();
  const n = useDraftExtras((s) => s.lookNumber);
  const right = next ? (
    next.variant === 'pill' ? (
      <Button title={next.title} size="s" href={next.href} onPress={next.onPress} fullWidth={false} style={{ height: 38, borderRadius: 19, paddingHorizontal: 18, marginRight: 4 }} />
    ) : (
      <Press
        accessibilityRole="link"
        onPress={() => {
          next.onPress?.();
          router.push(next.href);
        }}
        style={{ height: 44, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' }}
      >
        <Label letterSpacing={next.muted ? 1.6 : 2} weight={next.muted ? 400 : 600} color={next.muted ? color.sub : color.ink}>
          {next.title}
        </Label>
      </Press>
    )
  ) : undefined;
  return <Header leading="back" backHref={backHref} backLabel={backLabel} center={center === 'wordmark' ? 'wordmark' : <Label letterSpacing={3}>{lookLabel(n)}</Label>} right={right} />;
}
