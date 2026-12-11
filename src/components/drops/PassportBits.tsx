import React from 'react';
import { View } from 'react-native';
import { AngleClipMark, Button, Press, Sheet, Wordmark } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';

/** Green of the "Your size here" card (design/FitPassport). */
const FIT_GREEN = '#2E6B3A';

/**
 * "How it fits · POSECLIP" card shown on a brand's own product page: the crowd
 * fit line and two build → size chips.
 */
export function HowItFitsCard({ line, chips }: { line: string; chips: string[] }) {
  return (
    <View
      accessible
      accessibilityLabel={`How it fits people built like you, from POSECLIP. ${line}. ${chips.join('; ')}`}
      style={{ marginTop: 14, marginHorizontal: 16, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.surface, gap: 6 }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label color={color.sub}>How it fits</Label>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <AngleClipMark size={14} weight={10} arcWeight={7} />
          <Text size={11} weight={500} letterSpacing={3}>
            POSECLIP
          </Text>
        </View>
      </View>
      <Text size={14}>{line}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {chips.map((c) => (
          <View key={c} style={{ height: 24, paddingHorizontal: 9, borderRadius: 12, backgroundColor: color.paper, justifyContent: 'center' }}>
            <Text size={12}>{c}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/** "Sign in with POSECLIP Fit": 50 pt outlined pill with the mark. */
export function FitSignInButton({ onPress }: { onPress: () => void }) {
  return (
    <Press
      accessibilityLabel="Sign in with POSECLIP Fit"
      onPress={onPress}
      style={{
        marginTop: 14,
        marginHorizontal: 16,
        height: 50,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: color.ink,
        backgroundColor: color.paper,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      <AngleClipMark size={20} weight={10} arcWeight={7} />
      <Text size={13} letterSpacing={0.6}>
        Sign in with POSECLIP Fit
      </Text>
    </Press>
  );
}

/** Green-outlined card once the shopper shares their fit: their size here, the crowd line and Stop sharing. */
export function FitSharedCard({ size, line, brand, onStop }: { size: string; line: string; brand: string; onStop: () => void }) {
  return (
    <View accessibilityLiveRegion="polite" style={{ marginTop: 14, marginHorizontal: 16, padding: 14, borderRadius: 14, borderWidth: 1, borderColor: FIT_GREEN, gap: 4 }}>
      <Label color={FIT_GREEN}>Your size here: {size}</Label>
      <Text size={14}>{line}</Text>
      <Press accessibilityRole="button" onPress={onStop} style={{ alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' }}>
        <Text size={12} color={color.sub} style={{ textDecorationLine: 'underline' }}>
          Stop sharing my fit with {brand}
        </Text>
      </Press>
    </View>
  );
}

/**
 * Consent sheet before a brand sees your fit. Copy is the design's, word for word:
 * Fit Passport is off until you turn it on, and only height, usual sizes and fit preference are shared.
 */
export function FitConsentSheet({ visible, brand, onAllow, onClose }: { visible: boolean; brand: string; onAllow: () => void; onClose: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose} title={`Share your fit with ${brand}`} handle={false} style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16, paddingTop: 18 }}>
      <View style={{ gap: 12 }}>
        <Wordmark style={{ alignSelf: 'flex-start' }} />
        <Text size={22} weight={300} accessibilityRole="header">
          Share your fit with {brand}?
        </Text>
        <Text size={13} lineHeight={1.5} color={color.body}>
          Fit Passport is off until you turn it on. {brand} gets only what you typed in: your height, usual sizes and how you like things to fit, just to recommend a size. Never your
          name, email, photos, or anything you’ve bought on POSECLIP. Stop sharing any time.
        </Text>
        <Button title="Share my fit" onPress={onAllow} style={{ height: 54, borderRadius: 27 }} />
        <Press onPress={onClose} style={{ height: 46, alignItems: 'center', justifyContent: 'center' }}>
          <Text size={13}>Not now</Text>
        </Press>
      </View>
    </Sheet>
  );
}
