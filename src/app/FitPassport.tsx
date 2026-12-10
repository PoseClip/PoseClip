import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, Press, Screen, ScreenScroll } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { GradientFill } from '@/components/runway';
import { CtaBar, FitConsentSheet, FitSectionLabel, FitSharedCard, FitSignInButton, HowItFitsCard, OptionGroup, OptionPill, useCtaBarHeight } from '@/components/drops';

/**
 * Fit Passport (design/FitPassport.dc.html): how a brand's own product page looks with
 * POSECLIP Fit on it, as previewed from the Seller hub. Size pills, the "How it fits"
 * crowd card, "Sign in with POSECLIP Fit" → the consent sheet (Fit Passport is off until
 * you turn it on; copy word for word). "Share my fit" picks size 28 and shows the green
 * "Your size here" card with "Stop sharing my fit with Maison Verre".
 * The CTA "Add to bag · <size>" is the brand site's own button; the design gives it no action.
 * Back ("Back to Seller hub") → /Sellers. Search params: `shared=1` opens with the fit already shared.
 */
const BRAND = 'Maison Verre';
const SIZES = ['26', '27', '28', '29', '30'];

export default function FitPassportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ctaH = useCtaBarHeight();
  const params = useLocalSearchParams<{ shared?: string }>();
  const startShared = params.shared === '1' || params.shared === 'true';
  const [sz, setSz] = useState(startShared ? 2 : 1);
  const [sheet, setSheet] = useState(false);
  const [shared, setShared] = useState(startShared);

  return (
    <Screen>
      <View style={{ paddingTop: insets.top, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Press
            accessibilityLabel="Back to Seller hub"
            onPress={() => router.navigate('/Sellers')}
            style={{ width: 44, height: 44, marginLeft: -12, alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="back" size={20} color={color.ink} strokeWidth={1.6} />
          </Press>
          <Text size={12} letterSpacing={3} uppercase accessibilityRole="header">
            {BRAND}
          </Text>
        </View>
        <Text size={11} color={color.sub}>
          maisonverre.example
        </Text>
      </View>
      <ScreenScroll bottomBar={ctaH}>
        <Rise>
          <Hero>
            <View accessible={false} style={{ marginTop: 14, marginHorizontal: 16, height: 240, borderRadius: 14, overflow: 'hidden' }}>
              <GradientFill
                angle={160}
                stops={[
                  { offset: 0, color: '#E8E3D8' },
                  { offset: 1, color: '#BDB6A8' },
                ]}
              />
            </View>
          </Hero>
          <View style={{ paddingTop: 14, paddingHorizontal: 16 }}>
            <Text size={26} weight={300} accessibilityRole="header">
              Pleated wool trouser
            </Text>
            <Text size={15}>$290</Text>
          </View>
          <View>
            <FitSectionLabel>Size</FitSectionLabel>
            <OptionGroup grid accessibilityLabel="Size">
              {SIZES.map((label, i) => (
                <OptionPill key={label} fill label={label} selected={sz === i} onPress={() => setSz(i)} />
              ))}
            </OptionGroup>
          </View>
          <HowItFitsCard line="Runs small in the waist: 64% of 210 creators sized up" chips={['5′2″ · size 12 → 30', '5′9″ · size 8 → 28']} />
          {shared ? (
            <FitSharedCard size="28" line="41 people built like you bought 28 and kept it. 6 sized up." brand={BRAND} onStop={() => setShared(false)} />
          ) : (
            <FitSignInButton onPress={() => setSheet(true)} />
          )}
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ margin: 16, marginTop: 14, marginBottom: 38 }}>
            Maison Verre pays POSECLIP to show how it fits on its site, and again when you check out with your own fit. The size advice is free for you.
          </Text>
        </Rise>
      </ScreenScroll>
      <CtaBar title={`Add to bag · ${SIZES[sz]}`} onPress={() => undefined} />
      <FitConsentSheet
        visible={sheet}
        brand={BRAND}
        onClose={() => setSheet(false)}
        onAllow={() => {
          setSheet(false);
          setShared(true);
          setSz(2);
        }}
      />
    </Screen>
  );
}
