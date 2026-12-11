import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, Row, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { COLLAB_CREATOR_SHARE } from '@/lib/rules/fees';
import { UnderlineTabs } from '@/components/settings';
import { useListLoad } from '@/components/profile';
import { PageIntro, FinePrint, CollabCard, GiftRow, COLLAB_BRIEFS, COLLAB_GIFTS, pct } from '@/components/live';

/**
 * Creator · Collabs (design/Collabs.dc.html). Paid collabs / Gifts tabs.
 * Each brief shows what the creator gets (85% via splitCollab) and toggles Join / Joined;
 * gifts toggle Request / Requested. "How you get paid" → /CreatorPayTerms. Back → /CreatorEarnings.
 *
 * Search params: `tab` = paid (default) | gifts; `state` = loading | empty | error to preview list states.
 */
export default function CollabsScreen() {
  const { tab: tabParam, state } = useLocalSearchParams<{ tab?: string; state?: string }>();
  const [tab, setTab] = useState(tabParam === 'gifts' ? 1 : 0);
  const [joined, setJoined] = useState<number[]>([]);
  const [asked, setAsked] = useState<number[]>([]);
  const list = tab === 0 ? COLLAB_BRIEFS : COLLAB_GIFTS;
  const { status, retry } = useListLoad(list.length, state, 600);
  const flip = (arr: number[], i: number) => (arr.includes(i) ? arr.filter((x) => x !== i) : arr.concat(i));

  return (
    <Screen>
      <ScreenScroll>
        <Header backHref="/CreatorEarnings" />
        <Rise>
          <PageIntro eyebrow="Creator" title="Collabs" body="Paid briefs and gifts from brands. The fee is shown up front and held before you post." />
          <UnderlineTabs tabs={['Paid collabs', 'Gifts']} value={tab} onChange={setTab} accessibilityLabel="Collab type" style={{ marginHorizontal: 16, marginBottom: 6 }} />
          <View style={{ paddingHorizontal: 16 }}>
            {status === 'loading' ? (
              <View style={{ gap: 14, paddingTop: 14 }} accessibilityLabel="Loading collabs">
                {[0, 1, 2].map((i) => (
                  <View key={i} style={{ gap: 8 }}>
                    <Skeleton width="40%" height={11} />
                    <Skeleton width="80%" height={17} />
                    <Skeleton height={36} />
                    <Skeleton width={140} height={38} radius={19} />
                  </View>
                ))}
              </View>
            ) : status === 'error' ? (
              <ErrorState what="collabs" onRetry={retry} style={{ paddingVertical: 40 }} />
            ) : status === 'empty' ? (
              <EmptyState
                title={tab === 0 ? 'No paid collabs yet' : 'No gifts yet'}
                body={tab === 0 ? 'When brands post paid briefs you can join, they show up here.' : 'When brands offer you a piece, it shows up here.'}
                style={{ paddingVertical: 40 }}
              />
            ) : tab === 0 ? (
              <>
                {COLLAB_BRIEFS.map((b, i) => (
                  <CollabCard key={b.title} brief={b} joined={joined.includes(i)} onToggle={() => setJoined(flip(joined, i))} />
                ))}
                <FinePrint style={{ marginTop: 12 }}>
                  {`The brand pays the full fee before you post; you get ${pct(COLLAB_CREATOR_SHARE)} and POSECLIP keeps ${pct(1 - COLLAB_CREATOR_SHARE)}. It’s paid within 72 hours of your post going live, on top of any commission the post earns. Collab posts are labeled “Paid partnership”. Brands can’t edit your post or ask you to hide anything negative.`}
                </FinePrint>
              </>
            ) : (
              <>
                {COLLAB_GIFTS.map((g, i) => (
                  <GiftRow key={g.name} name={g.name} meta={g.meta} tone={g.tone} requested={asked.includes(i)} onToggle={() => setAsked(flip(asked, i))} />
                ))}
                <FinePrint style={{ marginTop: 12 }}>Gifts come with no obligation to post. If you do post a gifted piece, POSECLIP adds the “Gifted” label for you, and reviews of gifted pieces are labeled too.</FinePrint>
              </>
            )}
          </View>
          <Row title="How you get paid" href="/CreatorPayTerms" style={{ marginTop: 8, marginHorizontal: 16, marginBottom: 24 }} />
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
