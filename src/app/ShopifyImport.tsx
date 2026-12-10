import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { BottomBar, Header, Press, Screen, ScreenScroll, SectionTitle } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SwitchRow } from '@/components/settings';
import { BoxCheckRow, GatedButton, ImportProgress, PageIntro, SHOPIFY_COLLECTIONS, SellerNote } from '@/components/seller';

/**
 * Import from Shopify (design/ShopifyImport.dc.html).
 * Connect → pick collections (Winter 26 and Core shoes on) and sync switches →
 * Import N pieces → a short importing progress bar → "Imported N pieces ✓".
 * Disconnect, or changing the collections, resets the done state. Back → /SellerSetup.
 *
 * Search params (previews):
 *   connected = '1' to open already connected
 *
 * The importing step (progress bar between tapping Import and the ✓ label) is added
 * on top of the design, which jumps straight to done.
 */
type Phase = 'idle' | 'importing' | 'done';

export default function ShopifyImportScreen() {
  const { connected } = useLocalSearchParams<{ connected?: string }>();
  const [conn, setConn] = useState(connected === '1');
  const [sel, setSel] = useState<number[]>([0, 1]);
  const [sync, setSync] = useState({ stock: true, price: true, orders: true });
  const [phase, setPhase] = useState<Phase>('idle');
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const n = sel.reduce((a, i) => a + SHOPIFY_COLLECTIONS[i].count, 0);

  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stop, []);

  const reset = () => {
    stop();
    setPhase('idle');
    setProgress(0);
  };

  const run = () => {
    if (!conn || !n || phase !== 'idle') return;
    setPhase('importing');
    setProgress(0);
    let p = 0;
    timer.current = setInterval(() => {
      p = Math.min(1, p + 0.1);
      setProgress(p);
      if (p >= 1) {
        stop();
        setPhase('done');
      }
    }, 140);
  };

  const runLabel = !conn ? 'Connect Shopify to import' : phase === 'done' ? `Imported ${n} pieces ✓` : phase === 'importing' ? `Importing ${n} pieces…` : `Import ${n} pieces`;

  return (
    <Screen>
      <ScreenScroll bottomBar={112}>
        <Header backHref="/SellerSetup" />
        <Rise>
          <PageIntro eyebrow="Seller hub" title="Import from Shopify" body="Bring your catalog over in minutes. Stock stays in sync both ways, so you never sell something twice." />
          <View style={{ paddingHorizontal: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 52, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View accessible={false} style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: '#5E8E3E', alignItems: 'center', justifyContent: 'center' }}>
                  <Text size={15} weight={600} color={color.paper}>
                    S
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text size={15}>{conn ? 'luneatelier.myshopify.com' : 'Shopify store'}</Text>
                  <Text size={12} color={color.sub}>
                    {conn ? 'Connected · read products, write stock and orders' : 'Sign in to Shopify to connect'}
                  </Text>
                </View>
              </View>
              <Press
                onPress={() => {
                  setConn((c) => !c);
                  reset();
                }}
                style={{ height: 36, paddingHorizontal: 14, borderRadius: 18, justifyContent: 'center', borderWidth: conn ? 1 : 0, borderColor: color.lineStrong, backgroundColor: conn ? color.paper : color.ink }}
              >
                <Text size={12} color={conn ? color.oxblood : color.paper}>
                  {conn ? 'Disconnect' : 'Connect'}
                </Text>
              </Press>
            </View>

            {conn ? (
              <>
                <SectionTitle style={{ marginTop: 18, marginBottom: 0 }}>{`Collections to bring in · ${n} pieces`}</SectionTitle>
                {SHOPIFY_COLLECTIONS.map((c, i) => (
                  <BoxCheckRow
                    key={c.name}
                    title={c.name}
                    meta={`${c.count} pieces`}
                    checked={sel.includes(i)}
                    onChange={(on) => {
                      setSel((s) => (on ? s.concat(i) : s.filter((x) => x !== i)));
                      reset();
                    }}
                  />
                ))}
                <SectionTitle style={{ marginTop: 18, marginBottom: 0 }}>Sync</SectionTitle>
                <SwitchRow title="Keep stock in sync" detail="A sale on either side updates the other within a minute" value={sync.stock} onValueChange={(v) => setSync((s) => ({ ...s, stock: v }))} minHeight={54} />
                <SwitchRow title="Keep prices in sync" detail="Price changes in Shopify show here" value={sync.price} onValueChange={(v) => setSync((s) => ({ ...s, price: v }))} minHeight={54} />
                <SwitchRow title="Send POSECLIP orders to Shopify" detail="Fulfill them from Shopify like any other order" value={sync.orders} onValueChange={(v) => setSync((s) => ({ ...s, orders: v }))} minHeight={54} />
                <SellerNote radius={12} style={{ marginVertical: 16 }}>
                  We bring in photos, sizes, prices and stock. Each piece still needs its look photos before it can be tagged, and we flag any piece missing a size chart or return policy.
                </SellerNote>
              </>
            ) : null}
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {phase === 'importing' ? <ImportProgress progress={progress} label={`Importing ${n} pieces…`} /> : null}
        <GatedButton title={runLabel} ready={conn} onPress={run} letterSpacing={1.8} />
      </BottomBar>
    </Screen>
  );
}
