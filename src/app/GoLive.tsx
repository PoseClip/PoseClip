import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, BottomBar, Button, Chip, ChipRow, Field } from '@/ui';
import { Rise } from '@/motion';
import { color } from '@/theme/tokens';
import { formatUSD, SELLER_HUB_FEE, CREATOR_SHARE_OF_FEE } from '@/lib/rules/fees';
import { SwitchRow } from '@/components/settings';
import { PageIntro, SectionRule, FinePrint, ProLockBanner, ProLockNote, PieceCheckRow, CoHostRow, LIVE_PIECES, LIVE_DEALS, type LiveDeal, pct } from '@/components/live';

/**
 * Seller hub · Go live (design/GoLive.dc.html). A full-screen modal.
 * Title, Now / Schedule (date and time fields), pieces to show, a Pro live-only deal,
 * a Pro co-host invite, reach switches, then "Go live now" → /LiveHost or "Schedule live".
 * Back → /Sellers; the Free banner → /ProPlans.
 *
 * Search params: `plan` = Pro (default) | Free. On Free the banner shows, and the Pro-only
 * deal, co-host and promotion are locked with a "See Pro plans" link to /ProPlans.
 */
export default function GoLiveScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { plan } = useLocalSearchParams<{ plan?: string }>();
  const free = (plan ?? 'Pro') === 'Free';
  const toPlans = () => router.push('/ProPlans');

  const [title, setTitle] = useState('Winter tailoring, part 2: try-on and Q&A');
  const [when, setWhen] = useState<'now' | 'later'>('now');
  const [sel, setSel] = useState<string[]>(['blazer', 'trouser', 'shirt']);
  const [deal, setDeal] = useState<LiveDeal>('15%');
  const [cohost, setCohost] = useState<'invited' | 'none'>('invited');
  const [reach, setReach] = useState({ notify: true, waitlist: true, promote: false });
  const [sched, setSched] = useState(false);

  const effDeal: LiveDeal = free ? 'None' : deal;
  const effCohost = free ? 'none' : cohost;
  const barH = 66 + Math.max(insets.bottom, 16);

  const toggles = [
    { k: 'notify', label: 'Tell my 88k followers', sub: 'A push when you go live', pro: false },
    { k: 'waitlist', label: 'Tell waitlists for these pieces', sub: '412 people waiting on the blazer', pro: false },
    { k: 'promote', label: 'Promote this live', sub: 'Uses 1 of your 3 Pro promotions this month', pro: true },
  ] as const;

  return (
    <Screen>
      <ScreenScroll form bottomBar={barH}>
        <Header backHref="/Sellers" />
        <Rise>
          <PageIntro eyebrow="Seller hub" title="Go live" body="Show your pieces on camera and sell while people watch. Shoppers buy without leaving the live." />
          {free ? (
            <ProLockBanner onPress={toPlans} style={{ marginHorizontal: 16, marginBottom: 14 }}>
              Free sellers get 1 live a month, up to 30 minutes. Pro is unlimited, with co-hosts, live deals and promotion.
            </ProLockBanner>
          ) : null}
          <View style={{ paddingHorizontal: 16, gap: 16 }}>
            <Field label="Title" value={title} onChangeText={setTitle} maxLength={60} style={{ height: 48 }} />
            <ChipRow accessibilityLabel="When" style={{ flexWrap: 'nowrap' }}>
              {(
                [
                  ['now', 'Now'],
                  ['later', 'Schedule'],
                ] as const
              ).map(([id, label]) => (
                <Chip
                  key={id}
                  label={label}
                  selected={when === id}
                  onPress={() => {
                    setWhen(id);
                    setSched(false);
                  }}
                  style={{ flex: 1, height: 40, borderRadius: 20 }}
                />
              ))}
            </ChipRow>
            {when === 'later' ? (
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Field label="Date" defaultValue="Thu, Dec 10" containerStyle={{ flex: 1 }} style={{ height: 48 }} />
                <Field label="Time (ET)" defaultValue="7:00 PM" containerStyle={{ flex: 1 }} style={{ height: 48 }} />
              </View>
            ) : null}

            <SectionRule>{`Pieces to show · ${sel.length} of ${LIVE_PIECES.length}`}</SectionRule>
            <View>
              {LIVE_PIECES.map((p) => {
                const on = sel.includes(p.id);
                return (
                  <PieceCheckRow
                    key={p.id}
                    name={p.name}
                    tone={p.tone}
                    meta={`${formatUSD(p.priceCents)} · ${p.stock} in stock`}
                    on={on}
                    onToggle={() => setSel(on ? sel.filter((x) => x !== p.id) : sel.concat(p.id))}
                  />
                );
              })}
            </View>

            <SectionRule pro>Live-only deal</SectionRule>
            <ChipRow accessibilityLabel="Deal">
              {LIVE_DEALS.map((d) => (
                <Chip key={d} label={d === 'None' ? 'No deal' : `${d} off`} selected={effDeal === d} disabled={free && d !== 'None'} onPress={() => setDeal(d)} style={{ height: 40, borderRadius: 20, opacity: free && d !== 'None' ? 0.45 : 1 }} />
              ))}
            </ChipRow>
            <FinePrint style={{ marginTop: -8 }}>Deals are taken off the price each piece sold at over the last 30 days, and end when the live ends.</FinePrint>
            {free ? <ProLockNote onPress={toPlans} /> : null}

            <SectionRule pro>Co-host</SectionRule>
            <CoHostRow
              handle="@noor.wears"
              initials="NW"
              note={effCohost === 'invited' ? 'Invited · waiting for her yes' : 'Not invited'}
              actionLabel={effCohost === 'invited' ? 'Cancel' : 'Invite'}
              onAction={free ? toPlans : () => setCohost(cohost === 'invited' ? 'none' : 'invited')}
            />
            <FinePrint style={{ marginTop: -8 }}>Co-hosted lives show “Paid partnership” to every viewer. The creator earns your creator commission on sales during the live.</FinePrint>
            {free ? <ProLockNote onPress={toPlans} /> : null}

            <SectionRule>Reach</SectionRule>
            <View style={{ marginTop: -8 }}>
              {toggles.map((t) => (
                <SwitchRow
                  key={t.k}
                  title={t.label}
                  detail={t.sub}
                  last
                  disabled={free && t.pro}
                  value={free && t.pro ? false : reach[t.k]}
                  onValueChange={(v) => setReach({ ...reach, [t.k]: v })}
                />
              ))}
            </View>
            <FinePrint style={{ marginTop: 4, marginBottom: 16 }}>
              {`Live sales have the same ${pct(SELLER_HUB_FEE)} Seller Hub fee as any sale; when a co-host’s look made the sale, ${pct(CREATOR_SHARE_OF_FEE)} goes to them. Lives follow the Community guidelines and are monitored while they run. Practice first: only you can see a practice live.`}
            </FinePrint>
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {when === 'now' ? (
          <Button title="Go live now" variant="oxblood" haptic="medium" style={{ height: 54, borderRadius: 27 }} onPress={() => router.replace('/LiveHost')} />
        ) : (
          <Button
            title={sched ? 'Scheduled · Thu, Dec 10, 7 PM ✓' : 'Schedule live'}
            accessibilityState={{ selected: sched }}
            style={{ height: 54, borderRadius: 27, backgroundColor: color.ink }}
            onPress={() => setSched(true)}
          />
        )}
      </BottomBar>
    </Screen>
  );
}
