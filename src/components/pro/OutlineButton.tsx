import React from 'react';
import { Press, PressProps } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** 52 pt outline pill in a custom tint (the oxblood "Click to cancel"). */
export function OutlineButton({ title, tint = color.ink, style, ...rest }: Omit<PressProps, 'children'> & { title: string; tint?: string }) {
  return (
    <Press {...rest} style={[{ height: 52, borderRadius: 26, borderWidth: 1, borderColor: tint, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }, style]}>
      <Label letterSpacing={2} color={tint}>
        {title}
      </Label>
    </Press>
  );
}
