import React, { useState } from 'react';
import { Screen, ScreenScroll, Header, Icon } from '@/ui';
import { Rise } from '@/motion';
import { formatUSD, INSIDER_MONTHLY_CENTS, INSIDER_YEARLY_CENTS } from '@/lib/rules';
import { HubTitle, PerkList, FinePrint, CtaBar, CtaButton, useCtaBarHeight } from '@/components/protools';

/**
 * POSECLIP Insider (design/Insider.dc.html).
 * The optional shopper membership, coming later: four perks, the price and
 * cancel terms, and "Join the waitlist" → "You’re on the list ✓".
 * Prices come from fees.ts (INSIDER_*). No search params. Back → /Settings.
 */
const PERKS = [
  { icon: <Icon name="arrowRight" size={15} strokeWidth={1.8} />, t: 'Early drop access', b: 'Shop drops an hour before they open to everyone.' },
  { icon: <Icon name="arrowDown" size={15} strokeWidth={1.8} />, t: 'Price-drop alerts', b: 'Know the moment a saved piece is marked down.' },
  { icon: '▶', t: 'No ads in your feed', b: 'Free accounts see one labeled shoppable clip between creator clips. Insiders see none.' },
  { icon: '↺', t: 'Free return shipping', b: 'Once a month, on one order. The seller’s return window still applies.' },
];

export default function InsiderScreen() {
  const barH = useCtaBarHeight();
  const [joined, setJoined] = useState(false);
  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll bottomBar={barH}>
        <Rise>
          <HubTitle pill eyebrow="Coming later" title="POSECLIP Insider" titleSize={38} body="For shoppers who want first dibs. Browsing, posing and buying will always be free; Insider only adds extras." />
          <PerkList perks={PERKS} size={36} style={{ marginTop: 18 }} />
          <FinePrint size={13}>
            {formatUSD(INSIDER_MONTHLY_CENTS)} a month, or {formatUSD(INSIDER_YEARLY_CENTS)} a year, when it launches. It renews until you cancel, and you can cancel any time in Settings with one tap. Drops still open to everyone; Insiders just get in first. Any other returns that month use the seller’s normal return shipping.
          </FinePrint>
        </Rise>
      </ScreenScroll>
      <CtaBar>
        <CtaButton tone={joined ? 'done' : 'ink'} title={joined ? 'You’re on the list ✓' : 'Join the waitlist'} onPress={() => setJoined(true)} />
      </CtaBar>
    </Screen>
  );
}
