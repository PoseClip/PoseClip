import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Field, Press } from '@/ui';
import { Rise } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { PRO_TRIAL_DAYS } from '@/lib/rules';
import { usePlan, ProLocked, ProTag, HubTitle, OptionPills, StyleCard, StatusNote, CtaBar, CtaButton, useCtaBarHeight } from '@/components/protools';

/**
 * Storefront style (design/ProStorefront.dc.html).
 * Classic (grid) or Magazine (Pro) storefront. Pro: Magazine shows the issue
 * title field, cover-piece pills and "Preview the magazine storefront" → /Storefront.
 * Free: Magazine stays locked; tapping it shows the upsell note with
 * "Try it free for 14 days" → /ProPlans. "Publish storefront" → "Published ✓";
 * any edit resets it.
 *
 * Search params: plan = Free | Pro (design default Free; without the param the session plan is used).
 * Back → /Sellers.
 */
const COVERS = ['Square-toe loafer', 'Slingback', 'Penny loafer'];

export default function ProStorefrontScreen() {
  const router = useRouter();
  const { plan } = useLocalSearchParams<{ plan?: string }>();
  const free = usePlan(plan) === 'Free';
  const barH = useCtaBarHeight();
  const [style, setStyle] = useState<'classic' | 'mag' | null>(null);
  const [issue, setIssue] = useState('Issue 04 · The winter edit');
  const [cover, setCover] = useState(0);
  const [upsell, setUpsell] = useState(false);
  const [pub, setPub] = useState(false);
  const cur = style ?? (free ? 'classic' : 'mag');

  return (
    <Screen>
      <Header backHref="/Sellers" />
      <ScreenScroll bottomBar={barH} form>
        <Rise>
          <HubTitle eyebrow="Seller hub" title="Storefront style" body="How shoppers see your shop when they tap your name." />
          {free ? <ProLocked message="The magazine storefront is part of Pro." /> : null}
          <View accessibilityRole="radiogroup" accessibilityLabel="Storefront style" style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16 }}>
            <StyleCard
              accessibilityLabel="Classic, A clean grid of pieces"
              title="Classic"
              detail="A clean grid of pieces"
              selected={cur === 'classic'}
              onPress={() => {
                setStyle('classic');
                setUpsell(false);
                setPub(false);
              }}
            >
              <View style={{ flex: 1, padding: 8, backgroundColor: color.surface, flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
                {[color.stone, '#D6D1C8', '#D6D1C8', color.stone].map((c, i) => (
                  <View key={i} style={{ width: '48%', flexGrow: 1, height: '48%', backgroundColor: c }} />
                ))}
              </View>
            </StyleCard>
            <StyleCard
              accessibilityLabel={`Magazine, Pro, Cover, the piece, the maker, looks${free ? ', locked' : ''}`}
              title={
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text size={15}>Magazine</Text>
                  <ProTag />
                </View>
              }
              detail="Cover, the piece, the maker, looks"
              selected={cur === 'mag'}
              onPress={() => {
                if (free) setUpsell(true);
                else {
                  setStyle('mag');
                  setPub(false);
                }
              }}
            >
              <View style={{ flex: 1, padding: 10, backgroundColor: color.darkStage, justifyContent: 'flex-end' }}>
                <Text size={11} letterSpacing={1} color={color.paper} style={{ position: 'absolute', top: 10, left: 10 }}>
                  ISSUE 04
                </Text>
                <Text size={15} weight={300} lineHeight={1} color={color.paper}>
                  {'LUNE\nATELIER'}
                </Text>
                <Text size={11} letterSpacing={1} color={color.ember} style={{ marginTop: 4 }}>
                  THE WINTER EDIT
                </Text>
              </View>
            </StyleCard>
          </View>

          {!free && cur === 'mag' ? (
            <View style={{ paddingTop: 18, paddingHorizontal: 16, gap: 14 }}>
              <Field
                label="Issue title"
                value={issue}
                onChangeText={(t) => {
                  setIssue(t);
                  setPub(false);
                }}
                returnKeyType="done"
                style={{ height: 48 }}
              />
              <Label color={color.sub}>Cover piece</Label>
              <OptionPills
                accessibilityLabel="Cover piece"
                options={COVERS}
                value={cover}
                onChange={(i) => {
                  setCover(i);
                  setPub(false);
                }}
              />
              <Press accessibilityRole="link" pressScale={1} onPress={() => router.push('/Storefront')} style={{ alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' }}>
                <Text size={14} style={{ textDecorationLine: 'underline' }}>
                  Preview the magazine storefront
                </Text>
              </Press>
            </View>
          ) : null}

          {free && upsell ? (
            <Press accessibilityRole="link" accessibilityLabel={`Brands with a magazine storefront get a cover, a maker’s story and a page of the looks that wear their pieces. Try it free for ${PRO_TRIAL_DAYS} days`} pressScale={0.98} onPress={() => router.push('/ProPlans')} style={{ margin: 16 }}>
              <StatusNote style={{ marginHorizontal: 0, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16 }}>
                <Text size={14} lineHeight={1.45}>
                  Brands with a magazine storefront get a cover, a maker’s story and a page of the looks that wear their pieces.{' '}
                  <Text size={14} lineHeight={1.45} color={color.oxblood} style={{ textDecorationLine: 'underline' }}>
                    Try it free for {PRO_TRIAL_DAYS} days
                  </Text>
                </Text>
              </StatusNote>
            </Press>
          ) : null}
        </Rise>
      </ScreenScroll>
      <CtaBar>
        <CtaButton title={pub ? 'Published ✓' : 'Publish storefront'} onPress={() => setPub(true)} />
      </CtaBar>
    </Screen>
  );
}
