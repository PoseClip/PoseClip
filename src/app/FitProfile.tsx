import React from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, BottomBar, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { MeasurementField, useFit, fitActions, FIT_SIZES, FIT_PREFERENCES } from '@/components/fit';

/**
 * Fit Twins · your fit, once (design/FitProfile.dc.html).
 * Back → /Settings. Height slider (58–76 in, shown as 5′6″ with cm beside it),
 * usual size for tops (XS–2X) and how you like it to fit (Close, Relaxed,
 * Oversized). Every change is kept in the fit store (src/components/fit/fitStore.ts)
 * so Fit Twins reads it back. "Find my Fit Twins" → /FitTwins. No search params.
 */
const BOTTOM_BAR = 52 + 14 + 34;

export default function FitProfileScreen() {
  const fit = useFit();

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll bottomBar={BOTTOM_BAR} contentContainerStyle={{ paddingBottom: 150 }}>
        <Rise>
          <ScreenTitle title="Your fit" right={<Label color={color.sub}>Once</Label>} />
          <View style={{ padding: 16, gap: 18 }}>
            <Text size={13} lineHeight={1.5} color={color.sub}>
              Tell us once. We’ll match you with creators who share your height, size and how you like things to fit.
            </Text>
            <MeasurementField label="Height" value={fit.heightIn} onChange={fitActions.setHeight} accessibilityLabel="Height in inches" />
            <View style={{ gap: 8 }}>
              <Label color={color.sub}>Usual size, tops</Label>
              <ChipRow accessibilityLabel="Size">
                {FIT_SIZES.map((z) => (
                  <Chip key={z} label={z} selected={fit.size === z} haptic="selection" onPress={() => fitActions.setSize(z)} />
                ))}
              </ChipRow>
            </View>
            <View style={{ gap: 8 }}>
              <Label color={color.sub}>How you like it to fit</Label>
              <ChipRow accessibilityLabel="Fit">
                {FIT_PREFERENCES.map((z) => (
                  <Chip key={z} label={z} selected={fit.fit === z} haptic="selection" onPress={() => fitActions.setFit(z)} />
                ))}
              </ChipRow>
            </View>
            <Text size={12} lineHeight={1.5} color={color.sub}>
              Typed in by you. We never estimate your size or shape from photos, and we don’t ask for your weight. This is personal data: private, only used for matching, never shown on your profile or shared with a brand unless you turn on Fit Passport. Change or delete it in Settings.
            </Text>
            <Text size={15} lineHeight={1.3} style={{ marginTop: 6 }}>
              Fit matches are a guide, not a guarantee: fit, size and color can still vary, and POSECLIP isn’t responsible for how a piece fits.
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar line={false} style={{ paddingTop: 14, paddingHorizontal: 16 }}>
        <Button title="Find my Fit Twins" href="/FitTwins" />
      </BottomBar>
    </Screen>
  );
}
