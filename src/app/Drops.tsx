import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { EmptyState, ErrorState, Header, Icon, Chip, Press, Screen, ScreenScroll, ScreenTitle } from '@/ui';
import { Rise } from '@/motion';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useListLoad } from '@/components/profile';
import { ShareSheet } from '@/components/shop';
import { BellGlyph, Drop, DropKind, DropRow, DropRowSkeleton } from '@/components/drops';

/**
 * Drops (design/Drops.dc.html): the month's lives, releases, collabs, pre-orders
 * and launches. Filter tabs (All, Live, Releases, Collabs, Launches), a 44 pt alert
 * bell per drop, header bell → /AlertSettings and Share → the share sheet
 * (Send in a POSECLIP message → /NewMessage). Back → /Notifications.
 * Search params: `state=loading|empty|error` previews the list states.
 */
const DROPS: Drop[] = [
  { day: '2', dow: 'Wed', kind: 'Live', time: 'Now', title: 'Winter tailoring: try-on and Q&A', brand: 'Maison Verre', wait: '1,284', href: '/LiveNow' },
  { day: '10', dow: 'Thu', kind: 'Live', time: '7 PM', title: 'Halden loafer fitting, live', brand: 'Halden', wait: '920', href: '/Designer' },
  { day: '4', dow: 'Thu', kind: 'Release', time: '10 AM', title: 'Winter tailoring, part 2', brand: 'Maison Verre', wait: '1,240', href: '/DropLive' },
  { day: '6', dow: 'Sat', kind: 'Collab', time: '12 PM', title: 'Halden × Arc Studio loafer', brand: 'Halden', wait: '3,410', href: '/Designer' },
  { day: '8', dow: 'Tue', kind: 'Pre-order', time: '37 of 50', title: 'Oxblood wrap coat · Made to Demand', brand: 'RAE', wait: '37', href: '/MadeToDemand' },
  { day: '9', dow: 'Tue', kind: 'Launch', time: '9 AM', title: 'Rae Okafor’s first label', brand: 'RAE', wait: '860', href: '/Designer' },
  { day: '12', dow: 'Fri', kind: 'Release', time: '11 AM', title: 'Sheer knit, new colors', brand: 'Arc Studio', wait: '512', href: '/Product' },
  { day: '15', dow: 'Mon', kind: 'Collab', time: '10 AM', title: 'Verre × noor.wears capsule', brand: 'Maison Verre', wait: '2,075', href: '/Storefront' },
  { day: '19', dow: 'Fri', kind: 'Launch', time: '8 PM', title: 'Runway: Studio Halden SS27', brand: 'Halden', wait: '4,980', href: '/Runway' },
  { day: '18', dow: 'Jan', kind: 'Launch', time: '7 days', title: 'Runway Week · independent labels', brand: '14 small labels', wait: '6,210', href: '/RunwayWeek' },
];

type Filter = 'All' | DropKind;
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'All', label: 'All' },
  { key: 'Live', label: 'Live' },
  { key: 'Release', label: 'Releases' },
  { key: 'Collab', label: 'Collabs' },
  { key: 'Launch', label: 'Launches' },
];

export default function DropsScreen() {
  const router = useRouter();
  const { state } = useLocalSearchParams<{ state?: string }>();
  const [filter, setFilter] = useState<Filter>('All');
  const [alerts, setAlerts] = useState<Record<number, boolean>>({ 3: true, 6: true });
  const [shareOpen, setShareOpen] = useState(false);

  const rows = DROPS.map((d, i) => ({ d, i })).filter(({ d }) => filter === 'All' || d.kind === filter);
  const { status, retry } = useListLoad(rows.length, state, 600);

  return (
    <Screen>
      <Header
        backHref="/Notifications"
        right={
          <View style={{ flexDirection: 'row' }}>
            <Press accessibilityLabel="Notification settings" onPress={() => router.push('/AlertSettings')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <BellGlyph size={20} strokeWidth={1.4} />
            </Press>
            <Press accessibilityLabel="Share the drops calendar" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="shareUp" size={20} color={color.ink} strokeWidth={1.4} />
            </Press>
          </View>
        }
      />
      <ScreenScroll>
        <Rise>
          <ScreenTitle
            title="Drops"
            right={
              <Label letterSpacing={1.4} color={color.sub}>
                Dec 2026
              </Label>
            }
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            accessibilityRole="tablist"
            accessibilityLabel="Filter"
            contentContainerStyle={{ gap: 8, paddingVertical: 12, paddingHorizontal: 16 }}
          >
            {FILTERS.map((f) => (
              <Chip
                key={f.key}
                role="tab"
                label={f.label}
                selected={filter === f.key}
                haptic="selection"
                onPress={() => setFilter(f.key)}
                style={{ height: 34, borderRadius: 17, borderColor: color.ink }}
              />
            ))}
          </ScrollView>
          <View style={{ paddingHorizontal: 16, paddingBottom: 24 }}>
            {status === 'loading' ? (
              [0, 1, 2, 3, 4].map((k) => <DropRowSkeleton key={k} />)
            ) : status === 'error' ? (
              <ErrorState what="drops" onRetry={retry} style={{ paddingVertical: 48 }} />
            ) : status === 'empty' ? (
              <EmptyState
                glyph="◎"
                title="No drops yet"
                body="Follow brands and designers, and their releases, lives and collabs show up here."
                actionLabel="Notification settings"
                actionHref="/AlertSettings"
                style={{ paddingVertical: 48 }}
              />
            ) : (
              rows.map(({ d, i }) => (
                <DropRow key={d.title} drop={d} alertOn={!!alerts[i]} onToggleAlert={() => setAlerts((a) => ({ ...a, [i]: !a[i] }))} />
              ))
            )}
          </View>
        </Rise>
      </ScreenScroll>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share the drops calendar" url="https://poseclip.com/drops" messageHref="/NewMessage" />
    </Screen>
  );
}
