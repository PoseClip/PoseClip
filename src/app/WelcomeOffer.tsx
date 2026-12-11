import React, { useState } from 'react';
import { Screen, ScreenScroll, Header } from '@/ui';
import { Rise } from '@/motion';
import { formatUSD } from '@/lib/rules';
import { HubTitle, SectionLabel, SummaryBox, PerkList, FinePrint, CtaBar, CtaButton, useCtaBarHeight } from '@/components/protools';

/**
 * Welcome offer (design/WelcomeOffer.dc.html).
 * A brand-paid first-order offer (Halden, 20% for 14 days): how it works, a
 * worked example, and "Claim 20% off" → "Claimed · applies at checkout ✓".
 * The design has no countdown or Shop-now link; claiming stays on this screen.
 * No search params. Back → /Notifications.
 */
const OFFER = 0.2;
const EXAMPLE_CENTS = 32500; // Square-toe loafer
const pct = `${OFFER * 100}%`;
const off = Math.round(EXAMPLE_CENTS * OFFER);

export default function WelcomeOfferScreen() {
  const barH = useCtaBarHeight();
  const [done, setDone] = useState(false);
  return (
    <Screen>
      <Header backHref="/Notifications" />
      <ScreenScroll bottomBar={barH}>
        <Rise>
          <HubTitle
            pill
            eyebrow="Welcome offer · paid by Halden"
            title={`${pct} off your first Halden order`}
            titleSize={34}
            body="Halden pays for this, not you and not the designers on POSECLIP. One use, on any Halden piece, for 14 days."
          />
          <SectionLabel>How it works</SectionLabel>
          <PerkList
            perks={[
              { icon: '1', t: 'Claim it', b: 'It’s saved to your bag and applies at checkout.' },
              { icon: '2', t: 'Shop any Halden piece', b: 'Including ones you found in creators’ looks. Creators still earn their commission.' },
              { icon: '14', t: 'Use it within 14 days', b: 'After that it quietly expires. No auto-renew, nothing to cancel.' },
            ]}
          />
          <SummaryBox
            style={{ marginTop: 0 }}
            lines={[
              { k: 'Square-toe loafer', v: formatUSD(EXAMPLE_CENTS) },
              { k: `Welcome offer (${pct})`, v: `−${formatUSD(off)}` },
              { k: 'You pay', v: formatUSD(EXAMPLE_CENTS - off), weight: 600 },
            ]}
          />
          <FinePrint>Halden pays POSECLIP each time someone claims an offer. We never tell Halden who you are until you place an order with them.</FinePrint>
        </Rise>
      </ScreenScroll>
      <CtaBar>
        <CtaButton tone={done ? 'done' : 'ink'} title={done ? 'Claimed · applies at checkout ✓' : `Claim ${pct} off`} onPress={() => setDone(true)} />
      </CtaBar>
    </Screen>
  );
}
