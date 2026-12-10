import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Header, ScreenTitle, Row, Button, ButtonRow, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Pill } from '@/components/settings';

/**
 * Account status (design/AccountStatus.dc.html).
 * Standing card (Warning → Good standing once the appeal is accepted), the removed look with its
 * reason and an Appeal pill, what each level means, Guidelines and the design's prototype toggle.
 * No search params.
 */
const LEVELS: [string, string][] = [
  ['Good standing', 'Everything works'],
  ['Warning', 'A post was removed'],
  ['Limited', 'Can’t post or sell for 7 days'],
  ['Closed', 'Serious or repeated breaks'],
];

export default function AccountStatusScreen() {
  const [restored, setRestored] = useState(false);
  const r = restored;

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Account status" />
          <View accessible accessibilityLiveRegion="polite" style={{ margin: 16, padding: 16, backgroundColor: color.surface, flexDirection: 'row', gap: 14, alignItems: 'center' }}>
            <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: r ? color.ink : color.oxblood, alignItems: 'center', justifyContent: 'center' }}>
              {r ? (
                <Icon name="check" size={22} color={color.paper} strokeWidth={2} />
              ) : (
                <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                  <Path d="M12 7v6M12 17h.01" stroke={color.paper} strokeWidth={2} strokeLinecap="round" />
                </Svg>
              )}
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text size={17} weight={500}>
                {r ? 'Good standing' : 'Warning'}
              </Text>
              <Text size={13} color={color.body}>
                {r ? 'Your appeal was accepted and the look is back.' : '1 removed look. Nothing else is limited.'}
              </Text>
            </View>
          </View>
          <Label color={color.sub} style={{ marginHorizontal: 16, marginBottom: 8 }} accessibilityRole="header">
            What’s on your account
          </Label>
          <View accessibilityRole="list" style={{ paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <View style={{ width: 56, height: 72, backgroundColor: color.stone }} />
              <View style={{ flex: 1, gap: 4 }}>
                <Text size={15} weight={500}>
                  Look 31 removed
                </Text>
                <Text size={13} color={color.body}>
                  Nov 28 · Tagged a brand that wasn’t worn (Tag honestly)
                </Text>
                <Text size={12} lineHeight={1.5} color={color.sub}>
                  Why: the tagged brand doesn’t match the photo (Community guidelines 04). Found by a person on our team after a report, not automatically. Your options: appeal here, and in the EU an out-of-court dispute settlement body or a court.
                </Text>
                <Text size={12} color={r ? color.ink : color.sub}>
                  {r ? 'Appeal accepted Dec 1 · look restored' : 'You can appeal until Dec 28'}
                </Text>
                {!r ? <Pill title="Appeal" href="/Appeal" style={{ marginTop: 4 }} /> : null}
              </View>
            </View>
          </View>
          <View style={{ padding: 16, paddingTop: 18 }}>
            <Label color={color.sub} style={{ marginBottom: 8 }} accessibilityRole="header">
              What each level means
            </Label>
            {LEVELS.map(([t, d]) => (
              <Row
                key={t}
                title={t}
                right={
                  <Text size={13} color={color.sub}>
                    {d}
                  </Text>
                }
              />
            ))}
            <Text size={12} color={color.sub} style={{ marginTop: 12 }}>
              Warnings drop off after 90 days with no new ones.
            </Text>
          </View>
          <ButtonRow style={{ paddingHorizontal: 16, paddingBottom: 28 }}>
            <Button title="Guidelines" variant="outline" href="/CommunityGuidelines" />
            <Button title={`Prototype: ${r ? 'show warning' : 'show restored'}`} variant="outline" onPress={() => setRestored(!r)} style={{ paddingHorizontal: 8 }} />
          </ButtonRow>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
