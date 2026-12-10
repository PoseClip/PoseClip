import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Screen, ScreenScroll, Header, Chip, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Accordion, AccordionItem } from '@/components/help';

/**
 * FAQ (design/FAQ.dc.html).
 * Topic chips (All · Shooting · Shopping · Creators · Account) filter nine
 * questions; one answer unfolds at a time (the first is open by default, as in the design).
 * "Contact us" → /Contact. Back goes to Help. No search params.
 */
const Q: { t: string; q: string; a: string }[] = [
  { t: 'Shooting', q: 'How does the six-angle shoot work?', a: 'Open the camera, step into the outline and follow the shot list: front, walk, sit, three-quarter, back and a close-up. We capture each one when you hold still and line them up on the same backdrop.' },
  { t: 'Shooting', q: 'Can I upload photos I already have?', a: 'Yes. Tap the gallery square in the camera and pick up to six photos. We crop them to match, and you can reorder them on the contact sheet.' },
  { t: 'Shooting', q: 'What makes a good angle clip?', a: 'Plain wall, even light, full body in frame. Turn slowly between angles and keep your feet on the same spot.' },
  { t: 'Shopping', q: 'How do I see what someone is wearing?', a: 'Tap any dot on the outfit. A card shows the brand, price, size worn and the designer, with View piece and Add to bag.' },
  { t: 'Shopping', q: 'Who handles my order and returns?', a: 'The verified seller ships your order. Returns follow their policy, shown on every piece page before you buy.' },
  { t: 'Creators', q: 'What is creator credit?', a: 'When someone buys a piece from a look you tagged, you earn a share of that sale. Earnings show up in Activity.' },
  { t: 'Creators', q: 'How do I get the verified check?', a: 'Designers, brands, sellers and stylists can apply from Get verified. We check your brand name, shop link and proof of business.' },
  { t: 'Account', q: 'How do I block or unfollow someone?', a: 'Open their profile and tap the menu. Blocking stops them seeing your looks or messaging you. They are not notified.' },
  { t: 'Account', q: 'Can I make a lookbook private?', a: 'Yes. Open the lookbook, tap Edit and switch Visibility to Private.' },
];
const TABS = ['All', 'Shooting', 'Shopping', 'Creators', 'Account'];

export default function FAQScreen() {
  const [tab, setTab] = useState('All');
  const [open, setOpen] = useState(0);
  const list = Q.filter((q) => tab === 'All' || q.t === tab);

  return (
    <Screen>
      <Header backHref="/Help" backLabel="Back to help" center={null} />
      <ScreenScroll>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <Display size={44} lineHeight={1} accessibilityRole="header">
              FAQ
            </Display>
            <Label letterSpacing={1.5} color={color.sub} accessibilityLiveRegion="polite">
              {list.length} answers
            </Label>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, gap: 8 }} accessibilityRole="radiogroup" accessibilityLabel="Topic">
            {TABS.map((t) => (
              <Chip
                key={t}
                label={t}
                selected={tab === t}
                size="s"
                style={{ height: 34, borderRadius: 17, paddingHorizontal: 14 }}
                onPress={() => {
                  setTab(t);
                  setOpen(-1);
                }}
              />
            ))}
          </ScrollView>

          <Accordion style={{ marginTop: 16, marginHorizontal: 16 }}>
            {list.map((q, i) => (
              <AccordionItem key={q.q} n={String(i + 1).padStart(2, '0')} question={q.q} answer={q.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </Accordion>

          <View style={{ marginTop: 24, marginBottom: 30, marginHorizontal: 16, alignItems: 'center', gap: 10 }}>
            <Text size={15} align="center">
              Didn’t find your answer?
            </Text>
            <Button title="Contact us" size="m" fullWidth={false} href="/Contact" style={{ paddingHorizontal: 22 }} />
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
