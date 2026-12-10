import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Section, Row, Button, Switch } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { SwitchRow, Segmented, Pill } from '@/components/settings';

/**
 * Notification settings (design/AlertSettings.dc.html).
 * Drops and releases, reminder lead time, marketing (email + text with the SMS consent box),
 * per-brand alert levels, orders and delivery, channels, quiet hours; "Preview alerts" → LockScreen.
 * No search params.
 */
type Key = 'rel' | 'col' | 'lau' | 'run' | 'res' | 'pri' | 'shp' | 'ofd' | 'dlv' | 'push' | 'mail' | 'sms' | 'quiet';
const ON: Record<Key, boolean> = { rel: true, col: true, lau: true, run: false, res: true, pri: false, shp: true, ofd: true, dlv: true, push: true, mail: false, sms: false, quiet: true };
const BRANDS: [string, string][] = [
  ['Maison Verre', 'Next drop Dec 4'],
  ['Halden', 'Collab Dec 6'],
  ['Arc Studio', 'Restock Dec 12'],
  ['RAE', 'Launch Dec 9'],
];
const LEVELS = ['All alerts', 'Drops only', 'Off'] as const;
const LEAD = ['1 hour', '15 min', 'At drop'];

export default function AlertSettingsScreen() {
  const [on, setOn] = useState(ON);
  const flip = (k: Key) => (v: boolean) => setOn((s) => ({ ...s, [k]: v }));
  const [lead, setLead] = useState(1);
  const [lv, setLv] = useState<Record<string, number>>({ 'Maison Verre': 0, Halden: 0, 'Arc Studio': 1, RAE: 0 });
  const [mk, setMk] = useState(true);
  const [sm, setSm] = useState(false);
  const [ask, setAsk] = useState(false);

  const flipSm = () => {
    if (sm) {
      setSm(false);
      setAsk(false);
    } else setAsk(true);
  };

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Notifications" />
          <Section title="Drops and releases">
            <SwitchRow title="New releases" detail="From brands and sellers you follow" value={on.rel} onValueChange={flip('rel')} />
            <SwitchRow title="Collabs" value={on.col} onValueChange={flip('col')} />
            <SwitchRow title="Launches" detail="New labels and first collections" value={on.lau} onValueChange={flip('lau')} />
            <SwitchRow title="Runway and live streams" detail="When a show or live shop starts" value={on.run} onValueChange={flip('run')} />
            <SwitchRow title="Back in stock" detail="Pieces you saved, in your size" value={on.res} onValueChange={flip('res')} />
            <SwitchRow title="Price drops" detail="On pieces you saved" value={on.pri} onValueChange={flip('pri')} />
          </Section>
          <Section title="Remind me before a drop">
            <Segmented options={LEAD} value={lead} onChange={setLead} accessibilityLabel="Reminder time" style={{ marginTop: 8 }} />
          </Section>
          <View accessibilityLabel="Marketing messages" style={{ marginTop: 18, padding: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            <Label letterSpacing={1.5} color={color.sub} style={{ marginBottom: 6 }} accessibilityRole="header">
              Marketing messages
            </Label>
            <MarketingRow title="Marketing emails" detail="The weekly edit and offers, from news@poseclip.com. Every email has an unsubscribe link. In Canada, the UK and the EU this starts off until you turn it on." value={mk} onValueChange={setMk} />
            <MarketingRow title="Offers and drop news by text" detail="Off unless you turn it on" value={sm} onValueChange={flipSm} />
            {ask ? (
              <View accessibilityLiveRegion="polite" style={{ marginTop: 6, paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: color.surface }}>
                <Text size={12} lineHeight={1.5} color={color.body}>
                  By tapping Agree, you agree to get recurring automated marketing texts from POSECLIP at (347) •••-••12. Consent isn’t a condition of buying. Up to 4 messages a month; message and data rates may apply. Reply STOP to cancel or HELP for help.
                </Text>
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
                  <Pill
                    title="Agree"
                    text="plain"
                    onPress={() => {
                      setSm(true);
                      setAsk(false);
                    }}
                  />
                  <Pill title="Not now" text="plain" tone="quiet" color={color.ink} onPress={() => setAsk(false)} style={{ backgroundColor: color.paper }} />
                </View>
              </View>
            ) : null}
            <Text size={12} color={color.sub} style={{ marginTop: 8 }}>
              Order, delivery, security and account messages are always sent. They aren’t marketing.
            </Text>
          </View>
          <Section title="Brands you follow">
            {BRANDS.map(([name, next]) => {
              const l = lv[name] ?? 0;
              return (
                <Row
                  key={name}
                  title={name}
                  detail={next}
                  right={
                    <Pill
                      title={LEVELS[l]}
                      tone={l === 0 ? 'oxblood' : l === 1 ? 'outline' : 'quiet'}
                      minWidth={92}
                      accessibilityLabel={`${name}: ${LEVELS[l]}. Tap to change.`}
                      onPress={() => setLv((s) => ({ ...s, [name]: (l + 1) % 3 }))}
                      style={{ paddingHorizontal: 12 }}
                    />
                  }
                />
              );
            })}
          </Section>
          <Section title="Orders and delivery">
            <SwitchRow title="Shipped" value={on.shp} onValueChange={flip('shp')} />
            <SwitchRow title="Out for delivery" value={on.ofd} onValueChange={flip('ofd')} />
            <SwitchRow title="Delivered, with photo" value={on.dlv} onValueChange={flip('dlv')} />
            <Row
              title="Delays and problems"
              right={
                <Text size={12} color={color.sub}>
                  Always on
                </Text>
              }
            />
          </Section>
          <Section title="How we reach you">
            <SwitchRow title="Push notifications" value={on.push} onValueChange={flip('push')} />
            <SwitchRow title="Email" detail="noor@studio.co" value={on.mail} onValueChange={flip('mail')} />
            <SwitchRow title="Text message" detail="For drops you set a reminder on" value={on.sms} onValueChange={flip('sms')} />
          </Section>
          <Section title="Quiet hours">
            <SwitchRow title="Pause 10 PM to 8 AM" detail="Drops you set a reminder for still come through" value={on.quiet} onValueChange={flip('quiet')} />
          </Section>
          <View style={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 28 }}>
            <Button title="Preview alerts" variant="outline" href="/LockScreen" />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}

/** Marketing row: long explanation under the title, switch aligned to the top. */
function MarketingRow({ title, detail, value, onValueChange }: { title: string; detail: string; value: boolean; onValueChange: (v: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 14, paddingVertical: 10 }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text size={15}>{title}</Text>
        <Text size={12} color={color.sub}>
          {detail}
        </Text>
      </View>
      <Switch value={value} onValueChange={onValueChange} accessibilityLabel={title} style={{ marginTop: 2 }} />
    </View>
  );
}
