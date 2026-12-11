import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Press, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { PersonRow, PersonRowSkeleton, FollowButton, useListLoad } from '@/components/profile';

/**
 * Follow requests & suggestions (design/FollowRequests.dc.html). Confirm or
 * delete each request; follow people suggested from your interests.
 *
 * Route params (for previewing states, not in the design):
 *   state = loading | empty | error   forces the requests list state.
 */
const REQ: [string, string, string][] = [
  ['Mira Chen', 'mira.c · 3 mutual followers', '#5E3D2B'],
  ['Dev Patel', 'devwears · 18 looks', '#2B2A28'],
  ['Jo Alvarez', 'jo.alv · Followed by ama.b', '#8E2A22'],
];
const SUG: [string, string, string][] = [
  ['Studio Halden', 'Designer · Verified · Tailoring', '#8E2A22'],
  ['Rae Okafor', 'Model · Launching Dec 9', '#5E3D2B'],
  ['Arc Studio', 'Knitwear · Restock Dec 12', '#1A1A1A'],
  ['June Ito', 'Creator · 61 six-angle looks', '#5F5F5B'],
];

export default function FollowRequestsScreen() {
  const { state } = useLocalSearchParams<{ state?: string }>();
  const [req, setReq] = useState<Record<string, 'yes' | 'no'>>({});
  const [f, setF] = useState<Record<string, boolean>>({});
  const requests = state === 'empty' ? [] : REQ;
  const waiting = requests.filter(([n]) => !req[n]).length;
  const { status, retry } = useListLoad(requests.length, state);

  return (
    <Screen>
      <Header backHref="/Followers" right={<View style={{ width: 44 }} />} />
      <ScreenTitle
        title="Follow requests"
        right={
          <Label color={color.sub} accessibilityLiveRegion="polite">
            {waiting} waiting
          </Label>
        }
      />
      <ScreenScroll>
        <Rise>
          <Text size={13} color={color.body} style={{ marginTop: 12, marginHorizontal: 16, marginBottom: 4 }}>
            Your lookbook is private, so you choose who can follow you.
          </Text>
          <View style={{ paddingHorizontal: 16 }}>
            {status === 'loading' ? (
              <PersonRowSkeleton count={3} minHeight={70} />
            ) : status === 'error' ? (
              <ErrorState what="requests" onRetry={retry} style={{ paddingVertical: 32 }} />
            ) : status === 'empty' ? (
              <EmptyState glyph="◎" title="No requests waiting" body="When someone asks to follow you, you’ll decide here." style={{ paddingVertical: 32 }} />
            ) : (
              <View accessibilityRole="list">
                {requests.map(([name, meta, tone]) => {
                  const r = req[name];
                  return (
                    <PersonRow
                      key={name}
                      name={name}
                      meta={meta}
                      tone={tone}
                      minHeight={70}
                      gap={10}
                      right={
                        r ? (
                          <Text size={12} color={color.sub} accessibilityLiveRegion="polite">
                            {r === 'yes' ? 'Now follows you' : 'Request deleted'}
                          </Text>
                        ) : (
                          <>
                            <Press accessibilityLabel={`Confirm request from ${name}`} onPress={() => setReq((s) => ({ ...s, [name]: 'yes' }))} style={{ height: 34, paddingHorizontal: 12, borderRadius: 17, backgroundColor: color.ink, justifyContent: 'center' }}>
                              <Label letterSpacing={1} color={color.paper}>
                                Confirm
                              </Label>
                            </Press>
                            <Press accessibilityLabel={`Delete request from ${name}`} onPress={() => setReq((s) => ({ ...s, [name]: 'no' }))} style={{ height: 34, paddingHorizontal: 12, borderRadius: 17, borderWidth: 1, borderColor: color.lineStrong, justifyContent: 'center' }}>
                              <Label letterSpacing={1}>Delete</Label>
                            </Press>
                          </>
                        )
                      }
                    />
                  );
                })}
              </View>
            )}
          </View>
          <View style={{ marginHorizontal: 16, paddingTop: 22, paddingBottom: 6, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, borderBottomWidth: 1, borderBottomColor: color.ink }}>
            <Text size={24} weight={300} accessibilityRole="header" style={{ flexShrink: 1 }}>
              Suggested for you
            </Text>
            <Label color={color.sub} numberOfLines={1}>
              From your interests
            </Label>
          </View>
          <View accessibilityRole="list" style={{ paddingHorizontal: 16, paddingBottom: 28 }}>
            {SUG.map(([name, meta, tone]) => {
              const on = !!f[name];
              return <PersonRow key={name} name={name} meta={meta} tone={tone} minHeight={70} href="/PersonProfile" right={<FollowButton on={on} name={name} onPress={() => setF((s) => ({ ...s, [name]: !on }))} />} />;
            })}
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
