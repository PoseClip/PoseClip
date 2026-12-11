import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { BottomBar, Button, Field, Header, Screen, ScreenScroll } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { InlineLink, mailTo } from '@/components/help';
import { CertifyRow, PageIntro, SellerNote, VerifyStep } from '@/components/seller';

/**
 * Confirm your business details (design/SellerVerify.dc.html).
 * INFORM Consumers Act check for high-volume sellers: legal name, tax ID, address,
 * phone and email (prefilled with the design's sample), bank account and government ID
 * already verified by Stripe (the ID itself is never shown on a profile, only the
 * name it was checked against here), a certification box and Confirm details.
 * Missing fields or an unticked box show the design's error copy; success shows the
 * green status and "Back to Seller hub" → /Sellers. Back → /Sellers. No search params.
 */
type Key = 'biz' | 'tax' | 'addr' | 'phone' | 'email';
const REQUIRED: [Key, string][] = [
  ['biz', 'the business name'],
  ['tax', 'the tax ID'],
  ['addr', 'the address'],
  ['phone', 'a phone number'],
  ['email', 'an email'],
];

export default function SellerVerifyScreen() {
  const router = useRouter();
  const [form, setForm] = useState<Record<Key, string>>({
    biz: 'Lune Atelier Lda',
    tax: 'PT 516 204 881',
    addr: 'Rua da Rosa 112, 1200-385 Lisboa, Portugal',
    phone: '+351 21 000 0000',
    email: 'ines@luneatelier.pt',
  });
  const [cert, setCert] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState(false);

  const set = (k: Key) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErr('');
  };
  const submit = () => {
    const miss = REQUIRED.find(([k]) => !form[k].trim());
    if (miss) setErr(`Add ${miss[1]}.`);
    else if (!cert) setErr('Tick the certification to continue.');
    else setDone(true);
  };

  return (
    <Screen>
      <ScreenScroll form bottomBar={112}>
        <Header backHref="/Sellers" />
        <Rise>
          <PageIntro
            eyebrow="Seller hub"
            title="Confirm your business details"
            body="You passed 200 sales and $5,000 in sales this year. US law (the INFORM Consumers Act) asks us to verify these details within 10 days. Due Dec 12."
          />
          {!done ? (
            <View style={{ gap: 14, paddingHorizontal: 16 }}>
              <Field label="Legal business name" value={form.biz} onChangeText={set('biz')} placeholder="As registered" autoComplete="organization" textContentType="organizationName" />
              <Field label="Tax ID (EIN, or VAT number outside the US)" value={form.tax} onChangeText={set('tax')} autoCapitalize="characters" autoCorrect={false} />
              <Field label="Business address" value={form.addr} onChangeText={set('addr')} placeholder="Street, city, postcode, country" textContentType="fullStreetAddress" />
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <Field label="Business phone" value={form.phone} onChangeText={set('phone')} keyboardType="phone-pad" textContentType="telephoneNumber" containerStyle={{ flex: 1 }} />
                <Field label="Business email" value={form.email} onChangeText={set('email')} keyboardType="email-address" autoCapitalize="none" textContentType="emailAddress" containerStyle={{ flex: 1 }} />
              </View>
              <VerifyStep title="Bank account" detail="Revolut •• 2231 · checked by Stripe" />
              <VerifyStep title="Government ID" detail="Ines Duarte · checked by Stripe Identity" />
              <SellerNote>
                <Text size={13} weight={500}>
                  What shoppers will see.
                </Text>{' '}
                Because your sales are over $20,000 a year, your listings will show your business name, address and a way to contact you, plus a button to report a problem to POSECLIP.
              </SellerNote>
              <CertifyRow
                checked={cert}
                onChange={(v) => {
                  setCert(v);
                  setErr('');
                }}
              >
                I certify this information is complete and correct. I’ll keep it current, and I’ll confirm it again each year.
              </CertifyRow>
              <Text size={13} color={color.oxblood} accessibilityRole="alert" accessibilityLiveRegion="polite" style={{ minHeight: 18 }}>
                {err}
              </Text>
            </View>
          ) : (
            <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: '#EAF4EE' }}>
              <Text size={14} lineHeight={1.5} color="#1F5A38">
                Thanks. Your details are verified. We’ll ask you to confirm them again by Dec 2, 2027.
              </Text>
            </View>
          )}
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 16 }}>
            {'If details aren’t confirmed by the due date, the law requires us to pause your listings until they are. Sales and payouts already made aren’t affected. Questions: '}
            <InlineLink color={color.sub} size={12} onPress={() => mailTo('sellers@poseclip.com')}>
              sellers@poseclip.com
            </InlineLink>
            .
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {!done ? (
          <Button title="Confirm details" onPress={submit} style={{ height: 54, borderRadius: 27 }} />
        ) : (
          <Button title="Back to Seller hub" variant="outline" onPress={() => router.navigate('/Sellers')} />
        )}
      </BottomBar>
    </Screen>
  );
}
