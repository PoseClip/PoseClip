import React, { useState } from 'react';
import { View } from 'react-native';
import { Header, Icon, Press, Screen, ScreenScroll } from '@/ui';
import { Rise } from '@/motion';
import { Display, Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ShareSheet } from '@/components/shop';
import { DayTabs, RunwayShow, ShowRow, WeekDay } from '@/components/drops';

/**
 * Runway Week (design/RunwayWeek.dc.html): Jan 18–24, seven day tabs, the day's
 * shows by house with a Remind me toggle each, and the closing note on how the
 * week works. Share → the share sheet (Send in a POSECLIP message → /NewMessage).
 * Back → /Drops. No search params.
 * The design has schedules for Mon and Tue; the other days repeat them, as the design does.
 */
const WEEK: WeekDay[] = [
  { dow: 'Mon', n: 18 },
  { dow: 'Tue', n: 19 },
  { dow: 'Wed', n: 20 },
  { dow: 'Thu', n: 21 },
  { dow: 'Fri', n: 22 },
  { dow: 'Sat', n: 23 },
  { dow: 'Sun', n: 24 },
];

const show = (time: string, house: string, what: string, bg: string, j: string, tc: string, p: string, skin: string): RunwayShow => ({ time, house, what, look: { bg, j, tc, p, skin } });

const SHOWS: Record<number, RunwayShow[]> = {
  0: [
    show('4 PM', 'Maison Verre', 'Paris · upcycled tailoring, 11 looks', '#E4E1DA', '#2F3A4A', '#F6F4EE', '#2F3A4A', '#C99A7A'),
    show('6 PM', 'RAE', 'Lagos · first runway, 14 looks', '#D6D1C8', '#6E1E24', '#151515', '#1E1E1E', '#D9AE90'),
    show('8 PM', 'Kōbō', 'Tokyo · leather, 9 looks', '#CBCBC7', '#5A3B2B', '#F6F4EE', '#2B2A28', '#D9AE90'),
    show('10 PM', 'Sable & Co.', 'Accra · resort, 8 looks', '#DCD6CB', '#C2683A', '#F6F4EE', '#E9E1D0', '#7A4B32'),
  ],
  1: [
    show('5 PM', 'Hana Mori', 'Osaka · pleats, 12 looks', '#E8E6E1', '#7A8C7E', '#F6F4EE', '#3C3C3A', '#E2B898'),
    show('7 PM', 'Ondine Studio', 'Marseille · knitwear', '#EDEDEA', '#BDB6A8', '#2B2B2B', '#8C8478', '#5A3B2B'),
    show('9 PM', 'Lune Atelier', 'Lisbon · shoes on the runway', '#E2E2DE', '#1A1A1A', '#F6F4EE', '#E4DDCD', '#8A5A3C'),
    show('11 PM', 'Teo Varga', 'Budapest · menswear, 10 looks', '#D4D2CD', '#3A2E28', '#F6F4EE', '#1E1E1E', '#D9AE90'),
  ],
};

export default function RunwayWeekScreen() {
  const [day, setDay] = useState(0);
  const [on, setOn] = useState<Record<string, boolean>>({ '0:1': true });
  const [shareOpen, setShareOpen] = useState(false);
  const list = SHOWS[day] ?? SHOWS[day % 2];

  return (
    <Screen>
      <Header
        backHref="/Drops"
        right={
          <Press accessibilityLabel="Share Runway Week" onPress={() => setShareOpen(true)} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="shareUp" size={20} color={color.ink} strokeWidth={1.4} />
          </Press>
        }
      />
      <ScreenScroll>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.ink }}>
            <Label letterSpacing={1.4} color={color.sub}>
              Every height, every size · Jan 18–24
            </Label>
            <Display accessibilityRole="header" style={{ marginTop: 2 }}>
              Runway Week
            </Display>
          </View>
          <DayTabs days={WEEK} value={day} onChange={setDay} />
          <View style={{ paddingHorizontal: 16 }}>
            {list.map((s, i) => {
              const k = `${day}:${i}`;
              return <ShowRow key={k} show={s} reminded={!!on[k]} onToggle={() => setOn((o) => ({ ...o, [k]: !o[k] }))} />;
            })}
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 14, marginHorizontal: 16 }}>
            Each collection is walked by creators of every height and size, not one sample size, and every look can be bought the moment it walks. Brands and designers pay for a
            runway slot and get shoppable fit clips for every body type.
          </Text>
        </Rise>
      </ScreenScroll>
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share Runway Week" url="https://poseclip.com/runway-week" messageHref="/NewMessage" />
    </Screen>
  );
}
