import React, { useState } from 'react';
import { View } from 'react-native';
import { Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Button, Field, Press, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ToggleRow, CheckRow } from '@/components/onboarding';
import { REGIONS, Role } from '@/lib/rules/account';
import { session } from '@/state/session';

/**
 * Start 2b · Verify your account (design/ProVerify.dc.html).
 * Pro roles verify in numbered steps (an accordion), submit for review, then keep setting up.
 *
 * Design props → search params (defaults as in the design):
 *   accountType 'Creator' | 'Designer' | 'Brand' | 'Manufacturer' | 'Business'   default 'Brand'
 *   region      'US' | 'Canada' | 'UK' | 'EU'                                   default 'US'
 * e.g. /ProVerify?accountType=Manufacturer&region=EU
 */
type ProRole = Exclude<Role, 'Stylist'>;
type StepKey = 'id' | 'social' | 'biz' | 'brand' | 'factory' | 'shop' | 'auth';
type RegionLabel = 'US' | 'Canada' | 'UK' | 'EU';

const PRO_ROLES: ProRole[] = ['Creator', 'Designer', 'Brand', 'Manufacturer', 'Business'];
const STEPS: Record<ProRole, StepKey[]> = {
  Creator: ['id', 'social'],
  Designer: ['id', 'biz', 'brand', 'auth'],
  Brand: ['id', 'biz', 'brand', 'auth'],
  Manufacturer: ['id', 'biz', 'factory', 'auth'],
  Business: ['id', 'biz', 'shop', 'auth'],
};
const INTRO: Record<ProRole, string> = {
  Creator: 'Creators get a verified badge, can claim a reserved username, and can earn from looks once you’re 18+ and set up payouts.',
  Designer: 'Designers get a verified badge, so people can tag your pieces in any look and shop them from your page.',
  Brand: 'Brands get a verified badge and a storefront, and every look that tags your pieces links back to you.',
  Manufacturer: 'Manufacturers get a verified maker page, so designers and brands on POSECLIP can find you and ask for samples.',
  Business: 'Boutiques, stores and agencies get a verified badge and business tools for selling and booking talent.',
};
const TITLE: Record<StepKey, string> = {
  id: 'Confirm it’s you',
  social: 'Link your social accounts',
  biz: 'Business details',
  brand: 'Prove the brand is yours',
  factory: 'Your factory',
  shop: 'Your store or agency',
  auth: 'You can act for it',
};
const DONE_TXT: Record<StepKey, string> = {
  id: 'ID and selfie checked',
  social: 'Account linked',
  biz: 'Details saved',
  brand: 'Website and email added',
  factory: 'Factory details saved',
  shop: 'Store details saved',
  auth: 'Confirmed',
};
const SOCIALS = ['Instagram', 'TikTok', 'YouTube', 'Pinterest'];
const MAKES = ['Cut & sew', 'Knitwear', 'Denim', 'Leather goods', 'Footwear', 'Accessories'];
const CERTS = ['OEKO-TEX', 'GOTS', 'Fair Trade', 'amfori BSCI'];
const SHOP_TYPES = ['Boutique', 'Department store', 'Online shop', 'Resale', 'Talent agency', 'Styling studio'];
const GREEN = '#2E6B3A';

function one(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default function ProVerifyScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ accountType?: string; region?: string }>();
  const typeParam = one(params.accountType);
  const type: ProRole = PRO_ROLES.includes(typeParam as ProRole) ? (typeParam as ProRole) : 'Brand';
  const regionParam = one(params.region);
  const reg: RegionLabel = REGIONS.some((r) => r.label === regionParam) ? (regionParam as RegionLabel) : 'US';
  const steps = STEPS[type];
  const typeLower = type.toLowerCase();
  const nextHref: Href = reg === 'US' ? '/Interests' : '/PrivacyChoices';

  const [done, setDone] = useState<Partial<Record<StepKey, boolean>>>({});
  const [open, setOpen] = useState<StepKey | null>('id');
  const [sent, setSent] = useState(false);
  const [scan, setScan] = useState(false);
  const [selfie, setSelfie] = useState(false);
  const [lic, setLic] = useState(false);
  const [auth, setAuth] = useState(false);
  const [soc, setSoc] = useState<Record<string, boolean>>({});
  const [makes, setMakes] = useState<Record<string, boolean>>({});
  const [certs, setCerts] = useState<Record<string, boolean>>({});
  const [shop, setShop] = useState('');

  const left = steps.filter((k) => !done[k]).length;
  const allDone = left === 0;

  const save = () => {
    if (!open || (open === 'auth' && !auth)) return;
    const d = { ...done, [open]: true };
    setDone(d);
    setOpen(steps.find((x) => !d[x]) ?? null);
  };
  const submit = () => {
    if (!allDone) return;
    session.set({ role: type, proStatus: 'In review' });
    setSent(true);
  };

  const changeText = 'Not a' + (/^[AEIOU]/.test(type) ? 'n ' : ' ') + typeLower + '? Change account type';
  const idNote = type === 'Creator' ? 'Use the ID that matches your legal name. Payouts later go to the same name.' : 'This is the person opening the account. Your name must match the business records or your role there.';
  const regLabel = reg === 'US' ? 'EIN (business tax ID)' : reg === 'Canada' ? 'Business number (BN)' : reg === 'UK' ? 'Companies House number' : 'Company registration or VAT number';
  const regPh = reg === 'US' ? '12-3456789' : reg === 'Canada' ? '123456789' : reg === 'UK' ? '01234567' : 'FR12345678901';
  const after = 'After you submit, you keep setting up while we review. Verification continues while you’re on the waitlist, and your badge and ' + typeLower + ' tools turn on once you’re in and approved.';
  const sentBody = 'You can keep going. We’ll email you when your ' + typeLower + ' account is approved, or if we need anything else.';
  const timeline: { mark: string; label: string; sub: string; ok: boolean }[] = [
    { mark: '✓', label: 'Submitted', sub: 'Just now', ok: true },
    { mark: '2', label: 'In review', sub: type === 'Creator' ? 'We check your ID and linked accounts.' : 'We check your ID, business records and website.', ok: false },
    { mark: '3', label: 'Waitlist', sub: 'Your account is saved. Review keeps going while you wait.', ok: false },
    { mark: '4', label: 'Badge on', sub: 'When your spot opens and review is done, your badge and ' + typeLower + ' tools turn on.', ok: false },
  ];

  const saveButton = <Button title="Save and continue" onPress={save} size="m" style={{ height: 48, borderRadius: 24 }} />;
  const toggleIn = (set: React.Dispatch<React.SetStateAction<Record<string, boolean>>>, n: string) => set((m) => ({ ...m, [n]: !m[n] }));

  const body = (k: StepKey) => {
    switch (k) {
      case 'id':
        return (
          <>
            <Text size={12} lineHeight={1.45} color={color.sub}>
              {idNote}
            </Text>
            <ToggleRow label="Scan your photo ID" status={scan ? 'Done ✓' : 'Start'} on={scan} onPress={() => setScan((v) => !v)} />
            <ToggleRow label="Take a quick selfie video" status={selfie ? 'Done ✓' : 'Start'} on={selfie} onPress={() => setSelfie((v) => !v)} />
            <Text size={12} lineHeight={1.45} color={color.sub}>
              Checked by our ID verification partner. Your ID is never shown on your profile.
            </Text>
            {saveButton}
          </>
        );
      case 'social':
        return (
          <>
            <Text size={12} lineHeight={1.45} color={color.sub}>
              Connect at least one account so we know it’s really yours. We only read your handle and follower count; we never post for you.
            </Text>
            {SOCIALS.map((n) => (
              <ToggleRow key={n} label={n} status={soc[n] ? 'Linked ✓' : 'Connect'} on={!!soc[n]} onPress={() => toggleIn(setSoc, n)} />
            ))}
            <Field label="What you post about" placeholder="Street style, menswear, modest fashion…" />
            {saveButton}
          </>
        );
      case 'biz':
        return (
          <>
            <Field label="Legal business name" placeholder="Maison Verre LLC" textContentType="organizationName" />
            <Field label={regLabel} placeholder={regPh} keyboardType="number-pad" />
            <Field label="Business address" placeholder="Street, city, ZIP" textContentType="fullStreetAddress" />
            <Text size={12} lineHeight={1.45} color={color.sub}>
              Must match your government business records.
            </Text>
            {saveButton}
          </>
        );
      case 'brand':
        return (
          <>
            <Field label="Website" placeholder="maisonverre.com" autoCapitalize="none" keyboardType="url" textContentType="URL" />
            <Field label="Work email at that website" placeholder="you@maisonverre.com" autoCapitalize="none" keyboardType="email-address" textContentType="emailAddress" />
            <Text size={12} lineHeight={1.45} color={color.sub}>
              We email a 6-digit code to that address. A matching domain proves you run the brand.
            </Text>
            <Field label="Trademark number (optional)" placeholder="US reg. no. or EUIPO no." />
            {saveButton}
          </>
        );
      case 'factory':
        return (
          <>
            <Field label="Factory address" placeholder="Street, city, country" textContentType="fullStreetAddress" />
            <Label color={color.body}>What you make</Label>
            <ChipRow role="list" accessibilityLabel="What you make" style={{ columnGap: 6 }}>
              {MAKES.map((n) => (
                <Chip key={n} label={n} role="checkbox" selected={!!makes[n]} onPress={() => toggleIn(setMakes, n)} style={{ height: 44, borderRadius: 22 }} />
              ))}
            </ChipRow>
            <Field label="Minimum order (units)" placeholder="50" keyboardType="number-pad" />
            <Label color={color.body}>Certifications (optional)</Label>
            <ChipRow role="list" accessibilityLabel="Certifications" style={{ columnGap: 6 }}>
              {CERTS.map((n) => (
                <Chip key={n} label={n} role="checkbox" selected={!!certs[n]} onPress={() => toggleIn(setCerts, n)} style={{ height: 44, borderRadius: 22 }} />
              ))}
            </ChipRow>
            <Text size={12} lineHeight={1.45} color={color.sub}>
              Upload certificates later from your profile. Brands see them on your maker page.
            </Text>
            {saveButton}
          </>
        );
      case 'shop':
        return (
          <>
            <Label color={color.body}>Type of business</Label>
            <ChipRow accessibilityLabel="Type of business" style={{ columnGap: 6 }}>
              {SHOP_TYPES.map((n) => (
                <Chip key={n} label={n} selected={shop === n} onPress={() => setShop(n)} style={{ height: 44, borderRadius: 22 }} />
              ))}
            </ChipRow>
            <Field label="Store address or website" placeholder="Shop address or URL" autoCapitalize="none" />
            <ToggleRow label="Upload business license or registration" status={lic ? 'Done ✓' : 'Upload'} on={lic} onPress={() => setLic((v) => !v)} />
            {saveButton}
          </>
        );
      case 'auth':
        return (
          <>
            <Field label="Your role there" placeholder="Founder, owner, marketing lead…" textContentType="jobTitle" />
            <CheckRow checked={auth} onChange={setAuth} accessibilityLabel="I can act for this business, and the details I gave are true." style={{ paddingVertical: 4 }}>
              I can act for this business, and the details I gave are true.
            </CheckRow>
            {saveButton}
          </>
        );
    }
  };

  const barHeight = 12 + 52 + 4 + 44;

  return (
    <Screen>
      <ScreenScroll form bottomBar={barHeight + Math.max(insets.bottom, 34) - 12}>
        <Header
          backHref="/SignUp"
          backLabel="Back to create account"
          sidePadding={8}
          center={
            <Label letterSpacing={3} color={color.ink}>
              {type} account
            </Label>
          }
        />
        {!sent ? (
          <Rise>
            <View style={{ paddingTop: 8, paddingHorizontal: 20 }}>
              <Text size={34} weight={300} lineHeight={1.05} accessibilityRole="header">
                Verify your{'\n'}
                {typeLower} account
              </Text>
              <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 10 }}>
                {INTRO[type]}
              </Text>
              <Press accessibilityRole="link" onPress={() => router.navigate('/SignUp')} style={{ marginTop: 4, minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
                <Text size={13} style={{ textDecorationLine: 'underline' }}>
                  {changeText}
                </Text>
              </Press>
            </View>
            <View style={{ marginTop: 8, marginHorizontal: 20, borderTopWidth: 1, borderTopColor: color.ink }}>
              {steps.map((k, i) => {
                const isDone = !!done[k];
                const active = open === k;
                const n = i + 1;
                return (
                  <View key={k} accessibilityLabel={TITLE[k]} style={{ borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}>
                    <Press
                      accessibilityLabel={`${TITLE[k]}. ${isDone ? DONE_TXT[k] : active ? `Step ${n} of ${steps.length}` : 'Not started'}`}
                      accessibilityState={{ expanded: active }}
                      pressScale={1}
                      onPress={() => setOpen(active ? null : k)}
                      style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12 }}
                    >
                      <View style={{ width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: isDone ? GREEN : active ? color.ink : 'transparent', borderWidth: isDone || active ? 0 : 1, borderColor: color.lineStrong }}>
                        <Text size={13} color={isDone || active ? color.paper : color.sub}>
                          {isDone ? '✓' : String(n)}
                        </Text>
                      </View>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text size={16} weight={500}>
                          {TITLE[k]}
                        </Text>
                        <Text size={12} color={color.sub}>
                          {isDone ? DONE_TXT[k] : active ? `Step ${n} of ${steps.length}` : 'Not started'}
                        </Text>
                      </View>
                    </Press>
                    {active ? <View style={{ gap: 14, paddingTop: 4, paddingBottom: 16 }}>{body(k)}</View> : null}
                  </View>
                );
              })}
            </View>
            <Text size={12} lineHeight={1.45} color={color.sub} style={{ marginTop: 18, marginHorizontal: 20 }}>
              {after}
            </Text>
          </Rise>
        ) : (
          <Rise style={{ paddingTop: 8, paddingHorizontal: 20 }}>
            <Label letterSpacing={1.5} color={GREEN}>
              Submitted · in review
            </Label>
            <Text size={34} weight={300} lineHeight={1.05} accessibilityRole="header" style={{ marginTop: 8 }}>
              Thanks. We’re{'\n'}checking it now.
            </Text>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 10 }}>
              {sentBody}
            </Text>
            <View accessibilityRole="list" style={{ marginTop: 22, borderTopWidth: 1, borderTopColor: color.ink }}>
              {timeline.map((t) => (
                <View key={t.label} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: color.line }}>
                  <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: t.ok ? GREEN : 'transparent', borderWidth: t.ok ? 0 : 1, borderColor: color.lineStrong }}>
                    <Text size={13} color={t.ok ? color.paper : color.sub}>
                      {t.mark}
                    </Text>
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text size={15} weight={500}>
                      {t.label}
                    </Text>
                    <Text size={12} lineHeight={1.4} color={color.sub}>
                      {t.sub}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
            <Press accessibilityRole="link" onPress={() => setSent(false)} style={{ marginTop: 6, minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
              <Text size={13} style={{ textDecorationLine: 'underline' }}>
                Review what I sent
              </Text>
            </Press>
          </Rise>
        )}
      </ScreenScroll>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 12, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 34), borderTopWidth: 1, borderTopColor: color.line, backgroundColor: color.paper, gap: 4 }}>
        {!sent ? (
          <>
            <Press
              accessibilityLabel={allDone ? 'Submit for review' : `Finish ${left} more step${left === 1 ? '' : 's'}`}
              accessibilityState={{ disabled: !allDone }}
              onPress={submit}
              style={{ height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', backgroundColor: allDone ? color.ink : color.line }}
            >
              <Label letterSpacing={2} color={allDone ? color.paper : color.sub}>
                {allDone ? 'Submit for review' : `Finish ${left} more step${left === 1 ? '' : 's'}`}
              </Label>
            </Press>
            <Press accessibilityRole="link" onPress={() => router.push(nextHref)} style={{ minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={13} color={color.sub} style={{ textDecorationLine: 'underline' }}>
                Finish later from Settings › Get verified
              </Text>
            </Press>
          </>
        ) : (
          <>
            <Button title="Continue setting up" href={nextHref} />
            <Text size={12} color={color.sub} align="center" style={{ minHeight: 44, paddingTop: 14 }}>
              Next: your style, camera, then the waitlist
            </Text>
          </>
        )}
      </View>
    </Screen>
  );
}
