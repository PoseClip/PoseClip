import React, { useState } from 'react';
import { Screen } from '@/ui';
import { CoachOverlay, CoachStep, CoachTargets, SellerHubPreview, useCoachRects } from '@/components/help';

/**
 * Seller hub tour (design/CoachSeller.dc.html).
 * A still of the Seller hub under a dimmed scrim with four tips: Friday payouts, the
 * orders-to-ship banner, the KPI grid and "+ Add a piece". Next / Back / tap-anywhere step
 * through; Skip tour → /Sellers; the last step's "Add a piece" → /AddPiece. No search params.
 *
 * The still is inert. Routes its pieces reach on the live Seller hub, for scripts/check-routes.mjs:
 * header → '/Help' '/Inbox' · profile line → '/Payouts' · banner → '/SellerFulfill' · Top pieces → '/Product' · bottom bar → '/Storefront'.
 */
const STEPS: CoachStep[] = [
  { key: 'payouts', title: 'Paid every Friday', body: 'Delivered orders pay out to your bank each Friday. Tap to see the next payout and your history.', place: 'below' },
  { key: 'ship', title: 'Ship on time', body: 'New orders show up here first. Add the tracking number and the buyer gets updates automatically.', place: 'below' },
  { key: 'kpis', title: 'Looks sell for you', body: 'When someone tags your piece in a look, shoppers buy it straight from there. Look → sale shows how often.', place: 'below' },
  { key: 'add', title: 'List a piece', body: 'Photos, sizes, price and stock. Choose Coming soon to build a waitlist before it drops.', place: 'above' },
];

export default function CoachSellerScreen() {
  const [i, setI] = useState(0);
  const { rects, report } = useCoachRects();
  return (
    <Screen>
      <CoachTargets report={report}>
        <SellerHubPreview />
      </CoachTargets>
      <CoachOverlay steps={STEPS} index={i} onIndex={setI} hole={rects[STEPS[i].key] ?? null} skipHref="/Sellers" finalHref="/AddPiece" finalLabel="Add a piece" />
    </Screen>
  );
}
