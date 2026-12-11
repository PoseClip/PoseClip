import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenScroll, Header, Button, Field, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ChipGrid } from '@/components/onboarding';
import { ROLES, REGIONS, Role, Region, AgeBand, ageBand, parseBirthday, checkUsername, usernameMessage, signUpNext, isProRole, roleAllowedForBand } from '@/lib/rules/account';
import { session } from '@/state/session';

/**
 * Start 2 · Create account (design/SignUp.dc.html).
 * Six role cards, name/username/email, birthday (or the app-store age box), region, Continue.
 *
 * Design props → search params (defaults as in the design):
 *   ageSource  'typed' | 'appStore'                      default 'typed'
 *   storeRange '18+' | '16–17' | '13–15' | 'under 13'    default '18+'   (used when ageSource=appStore)
 *   typedAge   '18+' | '16–17'                           default '18+'   (preview override until a birthday is typed)
 * e.g. /SignUp?typedAge=16–17  ·  /SignUp?ageSource=appStore&storeRange=13–15
 */
const ROLE_DESC: Record<Role, string> = {
  Stylist: 'Post looks, save lookbooks',
  Creator: 'Stylists, influencers, models',
  Designer: 'Get tagged in looks',
  Brand: 'Shop from every look',
  Manufacturer: 'Make for designers and brands',
  Business: 'Boutiques, stores, agencies',
};
/** Handles already in use in the sample data. */
const TAKEN = ['noor.wears', 'lune.atelier', 'kofi.m'];
const AVAILABLE_GREEN = '#2E6B3A';
const BAR_CONTENT = 12 + 52 + 8 + 46;

type StoreRange = '18+' | '16–17' | '13–15' | 'under 13';

function bandFromStore(r: StoreRange): AgeBand {
  if (r === '18+') return '18+';
  if (r === '16–17') return '16-17';
  return 'under16';
}

function one(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default function SignUpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ ageSource?: string; storeRange?: string; typedAge?: string }>();
  const fromStore = one(params.ageSource) === 'appStore';
  const storeRange = (one(params.storeRange) ?? '18+') as StoreRange;
  const typedAge = one(params.typedAge) ?? '18+';

  const [role, setRole] = useState<Role>('Stylist');
  const [region, setRegion] = useState<Region>('us');
  const [name, setName] = useState('');
  const [uname, setUname] = useState('');
  const [email, setEmail] = useState('');
  const [birthday, setBirthday] = useState('');

  const typedBirthday = parseBirthday(birthday);
  const band: AgeBand = fromStore ? bandFromStore(storeRange) : typedBirthday ? ageBand(typedBirthday) : typedAge === '16–17' ? '16-17' : '18+';
  const minor = band === '16-17';
  const under = band === 'under16';
  const effectiveRole: Role = minor ? 'Stylist' : role;
  const maker = effectiveRole === 'Designer' || effectiveRole === 'Brand' || effectiveRole === 'Manufacturer' || effectiveRole === 'Business';
  const pro = isProRole(effectiveRole);

  const check = useMemo(() => checkUsername(uname, TAKEN), [uname]);
  const unameMsg = usernameMessage(check);
  const unameColor = check.ok ? AVAILABLE_GREEN : check.reason === 'empty' ? color.sub : color.oxblood;
  const unameBad = !check.ok && check.reason !== 'empty';

  const next = signUpNext(band, effectiveRole, region);
  const canContinue = !unameBad && next !== 'blocked';

  const nameLabel = maker ? (effectiveRole === 'Manufacturer' ? 'Company name' : effectiveRole === 'Business' ? 'Business name' : 'House or brand name') : 'Your name';
  const namePh = maker ? (effectiveRole === 'Manufacturer' ? 'Atelier Ribeiro Têxteis' : effectiveRole === 'Business' ? 'Rue Boutique' : 'Maison Verre') : 'Noor Williams';
  const proNote =
    effectiveRole +
    ' accounts verify next: ' +
    (effectiveRole === 'Creator' ? 'your ID and a linked social account' : effectiveRole === 'Manufacturer' ? 'your ID, business records and factory' : 'your ID, business records and ' + (effectiveRole === 'Business' ? 'store' : 'website')) +
    '. You keep setting up while we review, then join the waitlist.';
  const storeNote = under
    ? ' POSECLIP is for people 16 and older, so we can’t make an account. Nothing you entered was kept.'
    : minor
      ? ' A parent or guardian needs to approve your account next.'
      : ' No birthday needed. We only get your age range, never your exact birthday.';

  const continueNow = () => {
    if (!canContinue) return;
    session.set({
      role: effectiveRole,
      region,
      ageBand: band,
      username: check.ok ? check.handle : session.get().username,
      displayName: name.trim() || session.get().displayName,
      parentConsent: minor ? 'pending' : 'n/a',
    });
    if (next === 'ParentConsent') router.push('/ParentConsent');
    else if (next === 'ProVerify') router.push({ pathname: '/ProVerify', params: { accountType: effectiveRole, region: REGIONS.find((r) => r.key === region)?.label ?? 'US' } });
    else if (next === 'Interests') router.push('/Interests');
    else router.push('/PrivacyChoices');
  };

  const rows: Role[][] = [];
  for (let i = 0; i < ROLES.length; i += 2) rows.push(ROLES.slice(i, i + 2));

  return (
    <Screen>
      <ScreenScroll form bottomBar={BAR_CONTENT + Math.max(insets.bottom, 34)}>
        <Rise>
          <Header backHref="/Welcome" center="Step 1 of 2" sidePadding={4} style={{ paddingRight: 16 }} />
          <View style={{ paddingTop: 6, paddingHorizontal: 20 }}>
            <Text size={34} weight={300} lineHeight={1.05} accessibilityRole="header">
              Join{'\n'}POSECLIP
            </Text>
            <Text size={14} color={color.body} style={{ marginTop: 8 }}>
              Tell us how you show up in fashion.
            </Text>
          </View>

          <View style={{ marginTop: 22, marginHorizontal: 20 }} accessibilityLabel="I’m joining as">
            <Label letterSpacing={1.5}>I’m joining as</Label>
            <View style={{ gap: 8, marginTop: 10 }}>
              {rows.map((pair, i) => (
                <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
                  {pair.map((r) => {
                    const lock = !roleAllowedForBand(r, band) && minor;
                    const on = effectiveRole === r;
                    return (
                      <Press
                        key={r}
                        accessibilityLabel={`${r}. ${ROLE_DESC[r]}`}
                        accessibilityState={{ selected: on }}
                        disabled={lock}
                        pressScale={0.98}
                        onPress={() => setRole(r)}
                        style={{ flex: 1, minHeight: 76, padding: 12, borderRadius: 12, gap: 3, borderWidth: 1, borderColor: on ? color.ink : color.lineStrong, backgroundColor: on ? color.ink : color.paper }}
                      >
                        <Text size={16} weight={500} color={on ? color.paper : color.ink}>
                          {r}
                        </Text>
                        <Text size={12} lineHeight={1.35} color={on ? color.paper : color.ink} style={{ opacity: 0.8 }}>
                          {ROLE_DESC[r]}
                        </Text>
                      </Press>
                    );
                  })}
                </View>
              ))}
            </View>
            {minor ? (
              <Text size={12} lineHeight={1.45} color={color.sub} style={{ marginTop: 8 }}>
                Creator, designer, brand, manufacturer and business accounts are for people 18 and older. You can switch once you turn 18.
              </Text>
            ) : null}
          </View>

          <View style={{ marginTop: 24, marginHorizontal: 20, gap: 16 }}>
            <Field label={nameLabel} value={name} onChangeText={setName} placeholder={namePh} autoComplete="name" textContentType={maker ? 'organizationName' : 'name'} />
            <Field label="Username" value={uname} onChangeText={(t) => setUname(t.replace(/\s/g, ''))} placeholder="@yourname" autoCapitalize="none" autoCorrect={false} textContentType="username" hint={unameMsg} hintColor={unameColor} />
            <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" textContentType="emailAddress" />
            {!fromStore ? (
              <Field
                label="Birthday"
                value={birthday}
                onChangeText={setBirthday}
                placeholder="MM / DD / YYYY"
                keyboardType="number-pad"
                hint="You must be 16 or older. If you’re 16 or 17, a parent or guardian approves your account next. If you’re younger, we can’t make an account and we don’t keep what you entered. Your birthday isn’t shown on your profile. We’ll email you a sign-in link, no password needed."
              />
            ) : (
              <View style={{ padding: 12, backgroundColor: color.field }}>
                <Text size={13} lineHeight={1.45}>
                  <Text size={13} weight={500} lineHeight={1.45}>
                    Age confirmed by your app store · {storeRange}
                    {'\n'}
                  </Text>
                  {storeNote.trimStart()}
                </Text>
              </View>
            )}
            {pro ? (
              <Text size={13} lineHeight={1.45} style={{ padding: 12, backgroundColor: color.field }}>
                {proNote}
              </Text>
            ) : null}
            <View style={{ gap: 6 }}>
              <Label weight={500} color={color.sub}>
                Where you live
              </Label>
              <ChipGrid options={REGIONS} value={region} onChange={setRegion} accessibilityLabel="Where you live" height={38} />
              <Text size={11} color={color.sub}>
                From your phone’s region. Outside the US you choose your privacy settings next. Other countries: coming soon.
              </Text>
            </View>
          </View>
        </Rise>
      </ScreenScroll>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 12, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 34), borderTopWidth: 1, borderTopColor: color.line, backgroundColor: color.paper, gap: 8 }}>
        <Button title="Continue" onPress={continueNow} disabled={!canContinue} accessibilityState={{ disabled: !canContinue }} />
        <View style={{ height: 44, marginTop: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
          <Text size={11} color={color.sub}>
            By continuing you agree to the
          </Text>
          <Press accessibilityRole="link" accessibilityLabel="Terms & conditions" onPress={() => router.push('/Terms')} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text size={11} color={color.sub} style={{ textDecorationLine: 'underline' }}>
              Terms & conditions
            </Text>
          </Press>
          <Text size={11} color={color.sub}>
            .
          </Text>
        </View>
      </View>
    </Screen>
  );
}
