import React from 'react';
import { Linking, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Screen, ScreenScroll, Header, ScreenTitle, Section, Row, Switch, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { session, useSession } from '@/state/session';
import { security, useSecurity } from '@/components/security';

/**
 * Sign-in & security (design/SecuritySettings.dc.html).
 * Protection summary, sign-in methods, app lock, where you're signed in, alerts.
 * "Lock with Face ID" writes session.appLock; the rest lives in the security store.
 * Routes: Settings (back), PasskeySetup, TwoStep, PasscodeSetup, AppLock (preview).
 */
const DEVICES = [
  { name: 'iPhone 16 Pro', meta: 'This phone · Brooklyn, NY', icon: 'M7 2h10v20H7z M11 19h2', other: false },
  { name: 'iPad Air', meta: 'Last active Nov 29 · Brooklyn, NY', icon: 'M5 3h14v18H5z M11 18h2', other: true },
  { name: 'Pixel 9', meta: 'Last active Nov 12 · Newark, NJ', icon: 'M7 2h10v20H7z M11 19h2', other: true },
];

export default function SecuritySettingsScreen() {
  const appLock = useSession((s) => s.appLock);
  const { passkeys, twoStep, confirmPurchases, emailNewSignIns, loggedOut } = useSecurity();
  const face = appLock.biometrics;
  const strong = face && confirmPurchases;
  const devices = DEVICES.filter((d) => !loggedOut[d.name]);

  const setFace = (on: boolean) => session.set((s) => ({ appLock: { ...s.appLock, biometrics: on, enabled: on || s.appLock.passcodeSet } }));
  const logOut = (name: string) => security.set((s) => ({ loggedOut: { ...s.loggedOut, [name]: true } }));
  const logOutAll = () => security.set((s) => ({ loggedOut: { ...s.loggedOut, ...Object.fromEntries(DEVICES.filter((d) => d.other).map((d) => [d.name, true])) } }));

  return (
    <Screen>
      <ScreenScroll>
        <Rise>
          <Header backHref="/Settings" />
          <ScreenTitle title="Sign-in & security" />
          <View accessible accessibilityRole="summary" style={{ marginTop: 14, marginHorizontal: 16, padding: 14, backgroundColor: color.surface, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
              <Svg width={22} height={22} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
                <Path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M8.5 12l2.5 2.5 4.5-5" fill="none" stroke={color.paper} strokeWidth={1.6} />
              </Svg>
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <Text size={16} weight={500}>
                {strong ? 'Strong protection' : 'Good protection'}
              </Text>
              <Text size={13} color={color.body}>
                {strong ? 'Passkey, app lock and purchase checks are on.' : 'Turn on app lock and purchase checks for the most protection.'}
              </Text>
            </View>
          </View>

          <Section title="Sign in">
            <Row title="Passkeys" detail="Sign in with Face ID, no password" value={`${passkeys} on this iPhone`} href="/PasskeySetup" />
            <Row title="Email link" detail="noor@studio.co" value="On" />
            <Row title="Apple" detail="Linked Dec 1" value="On" />
            <Row title="Two-step verification" detail="A code when signing in on a new phone" value={twoStep ? 'On' : 'Off'} href="/TwoStep" />
          </Section>

          <Section title="App lock">
            <Row title="Lock with Face ID" detail="When you reopen POSECLIP" right={<Switch value={face} onValueChange={setFace} accessibilityLabel="Lock with Face ID" />} />
            <Row title="App passcode" detail="Used if Face ID doesn’t work" value={appLock.passcodeSet ? 'On' : 'Off'} href="/PasscodeSetup" />
            <Row title="Lock after" value="5 minutes" />
            <Row
              title="Confirm purchases with Face ID"
              detail="Before every checkout and payout change"
              right={<Switch value={confirmPurchases} onValueChange={(v) => security.set({ confirmPurchases: v })} accessibilityLabel="Confirm purchases with Face ID" />}
            />
            <Row title="Preview the lock screen" href="/AppLock" />
          </Section>

          <Section title="Where you’re signed in">
            {devices.map((d) => (
              <View key={d.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <Svg width={22} height={22} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
                  <Path d={d.icon} fill="none" stroke={color.ink} strokeWidth={1.4} />
                </Svg>
                <View style={{ flex: 1 }}>
                  <Text size={15}>{d.name}</Text>
                  <Text size={12} color={d.other ? color.sub : color.oxblood}>
                    {d.meta}
                  </Text>
                </View>
                {d.other ? (
                  <Press accessibilityLabel={`Log out ${d.name}`} onPress={() => logOut(d.name)} style={{ height: 32, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                    <Label letterSpacing={1}>Log out</Label>
                  </Press>
                ) : null}
              </View>
            ))}
          </Section>

          <Section title="Alerts">
            <Row title="Email me about new sign-ins" right={<Switch value={emailNewSignIns} onValueChange={(v) => security.set({ emailNewSignIns: v })} accessibilityLabel="Email me about new sign-ins" />} />
          </Section>

          <View style={{ paddingTop: 20, paddingHorizontal: 16, paddingBottom: 28 }}>
            <Button title="Log out of all other devices" variant="outline" onPress={logOutAll} />
          </View>
          <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginHorizontal: 16, marginBottom: 20 }}>
            Found a security problem in POSECLIP? Email{' '}
            <Text size={12} lineHeight={1.5} color={color.sub} accessibilityRole="link" style={{ textDecorationLine: 'underline' }} onPress={() => void Linking.openURL('mailto:security@poseclip.com').catch(() => undefined)}>
              security@poseclip.com
            </Text>
            . We reply within 2 business days and won’t take legal action over good-faith research.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
