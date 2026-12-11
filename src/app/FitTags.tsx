import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, ScreenTitle, Field, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useDraft } from '@/state/draft';
import { StepHeader, HeightStepper, FitPicker, FadeFooter, FADE_FOOTER_HEIGHT, draftActions, draftExtras, useDraftExtras, lookLabel, cmToIn, formatHeightIn } from '@/components/create';

/**
 * Create 3b · How it fits (design/FitTags.dc.html).
 * Your height (− / +), a Runs small / True to size / Runs large radio per piece, a fit note
 * in your words, and the "Shoppers will see" preview line. Back goes to Tag; "Next · post"
 * to AddSound. Height and each piece's fit are written to the draft through draftActions;
 * the note lives in the create-flow extras. No search params.
 */
const DEFAULT_HEIGHT_IN = 70;

export default function FitTagsScreen() {
  const pieces = useDraft((s) => s.pieces);
  const heightCm = useDraft((s) => s.heightCm);
  const { fitNote, lookNumber } = useDraftExtras();
  const inches = heightCm != null ? cmToIn(heightCm) : DEFAULT_HEIGHT_IN;

  useEffect(() => {
    draftActions.ensurePieces();
  }, []);

  const first = pieces[0];
  const firstWord = first ? first.name.split(' ').slice(-1)[0].toLowerCase() : '';
  const preview = [formatHeightIn(inches), first?.sizeWorn ? `wore ${first.sizeWorn}` : null, first?.fit ? `${firstWord} ${first.fit.toLowerCase()}` : null, fitNote ? `“${fitNote}”` : null].filter(Boolean).join(' · ');

  return (
    <Screen>
      <StepHeader backHref="/Tag" center="wordmark" />
      <ScreenScroll form bottomBar={FADE_FOOTER_HEIGHT + 30}>
        <Rise>
          <ScreenTitle
            title="How it fits"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                {lookLabel(lookNumber)}
              </Label>
            }
          />
          <View style={{ paddingTop: 14, paddingHorizontal: 16, gap: 14 }}>
            <Text size={13} lineHeight={1.5} color={color.sub}>
              Shoppers built like you filter by these tags. Honest fit notes mean fewer returns, and a better Fit Score for you.
            </Text>
            <HeightStepper inches={inches} onChange={draftActions.setHeightIn} />
            {pieces.map((p) => (
              <FitPicker key={p.id} piece={p} onChange={(fit) => draftActions.setPieceFit(p.id, fit)} />
            ))}
            <Field label="A fit note, in your words" value={fitNote} onChangeText={(t) => draftExtras.set({ fitNote: t })} style={{ height: 40, fontSize: 15 }} returnKeyType="done" />
            <View style={{ paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface, gap: 4 }}>
              <Label letterSpacing={1.4} color={color.sub}>
                Shoppers will see
              </Label>
              <Text size={14} accessibilityLiveRegion="polite">
                {preview}
              </Text>
            </View>
          </View>
        </Rise>
      </ScreenScroll>
      <FadeFooter>
        <Button title="Next · post" href="/AddSound" />
      </FadeFooter>
    </Screen>
  );
}
