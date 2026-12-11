import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Screen, Header, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { session, useSession } from '@/state/session';
import { FaceIdGlyph, Keypad, PasscodeDots, authenticateBiometric, biometricsAvailable, savePasscode, PASSCODE_LENGTH, WEAK_PASSCODES } from '@/components/security';

/**
 * App passcode setup (design/PasscodeSetup.dc.html).
 * Create a 6-digit passcode, enter it again, then optionally turn on Face ID for app lock.
 * The passcode goes to the keychain (src/components/security/passcode.ts); session.appLock
 * records only that one is set. Routes: SecuritySettings (back, Not now / Done).
 */
type Phase = 'create' | 'confirm' | 'done';

export default function PasscodeSetupScreen() {
  const insets = useSafeAreaInsets();
  const face = useSession((s) => s.appLock.biometrics);
  const [phase, setPhase] = useState<Phase>('create');
  const [first, setFirst] = useState('');
  const [cur, setCur] = useState('');
  const [err, setErr] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const checking = useRef(false);
  const mounted = useRef(true);
  useEffect(
    () => () => {
      mounted.current = false;
    },
    [],
  );

  const fail = (message: string) => {
    setCur('');
    setErr(message);
    setShakeKey((k) => k + 1);
  };

  const check = async (code: string) => {
    if (phase === 'create') {
      if (WEAK_PASSCODES.includes(code)) fail('That one’s easy to guess. Try another.');
      else {
        setFirst(code);
        setCur('');
        setPhase('confirm');
      }
    } else if (code === first) {
      await savePasscode(code);
      setPhase('done');
    } else fail('Those didn’t match. Enter your new passcode again.');
  };

  const press = (d: string) => {
    if (checking.current || cur.length >= PASSCODE_LENGTH) return;
    const next = cur + d;
    setCur(next);
    setErr('');
    if (next.length === PASSCODE_LENGTH) {
      checking.current = true;
      setTimeout(async () => {
        if (!mounted.current) return;
        await check(next);
        checking.current = false;
      }, 180);
    }
  };

  const faceOn = async () => {
    if (face) return;
    const ok = !(await biometricsAvailable()) || (await authenticateBiometric('Turn on Face ID for POSECLIP')) === 'success';
    if (ok) session.set((s) => ({ appLock: { ...s.appLock, biometrics: true, enabled: true } }));
  };

  const creating = phase === 'create';

  return (
    <Screen>
      <Header backHref="/SecuritySettings" />
      {phase !== 'done' ? (
        <>
          <Rise style={{ paddingTop: 40, paddingHorizontal: 24, alignItems: 'center', gap: 10 }}>
            <Label color={color.sub}>{creating ? 'Step 1 of 2' : 'Step 2 of 2'}</Label>
            <Text size={30} weight={300} align="center" accessibilityRole="header">
              {creating ? 'Create a passcode' : 'Enter it again'}
            </Text>
            <Text accessibilityLiveRegion="polite" size={14} lineHeight={1.45} color={err ? color.oxblood : color.body} align="center" style={{ minHeight: 40 }}>
              {err || (creating ? '6 digits to open POSECLIP if Face ID doesn’t work. Not your phone’s passcode.' : 'Just to be sure.')}
            </Text>
            <PasscodeDots filled={cur.length} shakeKey={shakeKey} style={{ marginTop: 6 }} />
          </Rise>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: Math.max(insets.bottom, 34) + 6 }}>
            <Keypad onDigit={press} onDelete={() => setCur((c) => c.slice(0, -1))} />
          </View>
        </>
      ) : (
        <View accessibilityLiveRegion="polite" style={{ paddingTop: 70, paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
          <View style={{ width: 100, height: 100, borderRadius: 26, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={46} height={46} viewBox="0 0 24 24" aria-hidden>
              <Path d="M6 10V8a6 6 0 0112 0v2 M5 10h14v11H5z M12 14v3" fill="none" stroke={color.paper} strokeWidth={1.6} />
            </Svg>
          </View>
          <Text size={30} weight={300} accessibilityRole="header">
            Passcode set
          </Text>
          <Text size={15} lineHeight={1.5} color={color.body} align="center">
            Use Face ID to open POSECLIP too? Your passcode stays as the backup.
          </Text>
          <Button
            title={face ? 'Face ID is on' : 'Turn on Face ID'}
            onPress={() => void faceOn()}
            accessibilityState={{ selected: face }}
            left={<FaceIdGlyph size={20} color={color.paper} />}
            style={{ height: 54, borderRadius: 27, gap: 10, marginTop: 8 }}
          />
          <Button title={face ? 'Done' : 'Not now'} variant="outline" href="/SecuritySettings" replace />
        </View>
      )}
    </Screen>
  );
}
