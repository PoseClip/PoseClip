import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Press, Icon, AngleClipMark } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { Glyph } from '@/components/social';
import { TAKE_IT_DOWN_HOURS } from '@/lib/rules/account';

/**
 * Help center (design/Help.dc.html).
 * Search box, the Take It Down banner, six popular topics (all open the FAQ), the
 * help link list and the "Still stuck?" contact card. Back goes to Settings. No search params.
 */
const TOPICS: { label: string; icon: string }[] = [
  { label: 'Shooting angles', icon: 'M4 8h3l2-3h6l2 3h3v11H4z M12 10a3.5 3.5 0 100 7 3.5 3.5 0 100-7' },
  { label: 'Tagging pieces', icon: 'M20 12l-8 8-9-9V3h8z M7.5 6a1.5 1.5 0 100 3 1.5 1.5 0 100-3' },
  { label: 'Orders & returns', icon: 'M5 8h14l-1 12H6z M9 8a3 3 0 016 0' },
  { label: 'Creator credit', icon: 'M12 3v18 M16 7H10a3 3 0 000 6h4a3 3 0 010 6H7' },
  { label: 'Verification', icon: 'M12 2l3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4z M8 12l3 3 5-6' },
  { label: 'Safety & privacy', icon: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' },
];

const LINKS: { label: string; sub: string; href: Href }[] = [
  { label: 'FAQ', sub: 'Quick answers to common questions', href: '/FAQ' },
  { label: 'Feed tips', sub: 'Replay the tour of the feed', href: '/CoachFeed' },
  { label: 'Camera tips', sub: 'How auto-angle capture works', href: '/CoachCapture' },
  { label: 'Seller tips', sub: 'A tour of the seller hub', href: '/CoachSeller' },
  { label: 'Trouble connecting', sub: 'What works offline', href: '/Offline' },
  { label: 'Contact us', sub: 'Orders, account and safety', href: '/Contact' },
  { label: 'Messages', sub: 'Your inbox and requests', href: '/Inbox' },
  { label: 'Seller hub', sub: 'Sales, orders and payouts', href: '/Sellers' },
  { label: 'Get verified', sub: 'For designers, brands and sellers', href: '/Verified' },
  { label: 'Blocked and muted', sub: 'Manage who can reach you', href: '/BlockedAccounts' },
  { label: 'Account status and appeals', sub: 'Removed posts and how to appeal', href: '/AccountStatus' },
  { label: 'Community guidelines', sub: 'What’s allowed on POSECLIP', href: '/CommunityGuidelines' },
  { label: 'Privacy policy', sub: 'Your data and your choices', href: '/PrivacyPolicy' },
  { label: 'Terms & conditions', sub: 'The rules of POSECLIP', href: '/Terms' },
];

export default function HelpScreen() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const links = q.trim() ? LINKS.filter((l) => `${l.label} ${l.sub}`.toLowerCase().includes(q.trim().toLowerCase())) : LINKS;

  return (
    <Screen>
      <Header
        backHref="/Settings"
        backLabel="Back to settings"
        center={null}
        right={
          <View accessibilityRole="image" accessibilityLabel="POSECLIP" style={{ paddingRight: 12 }}>
            <AngleClipMark size={26} weight={9} arcWeight={6} />
          </View>
        }
      />
      <ScreenScroll form>
        <Rise>
          <View style={{ paddingTop: 8, paddingHorizontal: 16 }}>
            <Display size={36} accessibilityRole="header">
              How can we help?
            </Display>
            <View style={{ marginTop: 14, height: 48, borderRadius: 24, backgroundColor: color.field, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16 }}>
              <Icon name="search" size={17} strokeWidth={1.5} />
              <TextInput
                accessibilityLabel="Search help"
                placeholder="Search help articles"
                placeholderTextColor={color.placeholder}
                selectionColor={color.oxblood}
                returnKeyType="search"
                value={q}
                onChangeText={setQ}
                style={{ flex: 1, height: 48, padding: 0, fontFamily: font.regular, fontSize: 15, color: color.ink }}
              />
            </View>
          </View>

          <Press accessibilityRole="link" pressScale={0.98} onPress={() => router.push('/TakeItDown')} style={{ marginTop: 20, marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: '#FBEDE8', flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text size={15} color="#6E1F19">
                Intimate image shared without consent?
              </Text>
              <Text size={12} lineHeight={1.45} color="#6E1F19">
                Ask us to take it down. We remove it and its copies within {TAKE_IT_DOWN_HOURS} hours, even if you don’t have an account.
              </Text>
            </View>
            <Text size={15} color="#6E1F19" accessible={false}>
              ›
            </Text>
          </Press>

          <View accessibilityLabel="Popular topics" style={{ marginTop: 20, marginHorizontal: 16, borderWidth: 1, borderColor: color.ink }}>
            <Label letterSpacing={1.5} style={{ paddingVertical: 8, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: color.ink }}>
              Popular topics
            </Label>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {TOPICS.map((t, i) => (
                <Press
                  key={t.label}
                  accessibilityRole="link"
                  accessibilityLabel={t.label}
                  pressScale={1}
                  onPress={() => router.push('/FAQ')}
                  style={{ width: '33.3333%', alignItems: 'center', gap: 8, paddingVertical: 16, paddingHorizontal: 6, borderRightWidth: i % 3 !== 2 ? 1 : 0, borderBottomWidth: i < 3 ? 1 : 0, borderColor: color.ink }}
                >
                  <Glyph d={t.icon} size={26} strokeWidth={1.3} />
                  <Text size={12} lineHeight={1.25} align="center">
                    {t.label}
                  </Text>
                </Press>
              ))}
            </View>
          </View>

          <View accessibilityLabel="Help links" style={{ marginTop: 22, marginHorizontal: 16, borderTopWidth: 1, borderTopColor: color.ink }}>
            {links.map((l) => (
              <Press key={l.label} accessibilityRole="link" accessibilityLabel={`${l.label}. ${l.sub}`} pressScale={1} onPress={() => router.push(l.href)} style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <View style={{ flex: 1 }}>
                  <Text size={16}>{l.label}</Text>
                  <Text size={12} color={color.sub}>
                    {l.sub}
                  </Text>
                </View>
                <Icon name="chevronRight" size={16} strokeWidth={1.5} />
              </Press>
            ))}
            {!links.length ? (
              <Text size={14} color={color.sub} style={{ paddingVertical: 16 }}>
                No articles match “{q.trim()}”. Try another word, or contact us below.
              </Text>
            ) : null}
          </View>

          <Press accessibilityRole="link" accessibilityLabel="Still stuck? Message the POSECLIP team. Contact" pressScale={0.98} onPress={() => router.push('/Contact')} style={{ marginTop: 22, marginHorizontal: 16, padding: 18, backgroundColor: color.darkSurface, borderRadius: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <View style={{ gap: 2, flexShrink: 1 }}>
              <Text size={18} weight={300} color={color.paper}>
                Still stuck?
              </Text>
              <Text size={12} color="#C9C9C3">
                Message the POSECLIP team
              </Text>
            </View>
            <View style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: color.paper, justifyContent: 'center' }}>
              <Label>Contact</Label>
            </View>
          </Press>
          <Text size={11} color={color.sub} align="center" style={{ marginTop: 20, marginBottom: 12, marginHorizontal: 16 }}>
            POSECLIP · Version 1.0
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
