import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSpring, withTiming } from 'react-native-reanimated';
import { Screen, ScreenScroll, Header, Button, Press, Icon, AngleClipMark } from '@/ui';
import { Rise, spring } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useSession } from '@/state/session';
import { FaceIdGlyph, authenticateBiometric, biometricsAvailable, security } from '@/components/security';

/**
 * Passkey setup · Face ID (design/PasskeySetup.dc.html).
 * Intro → the system "Save a passkey" sheet (drawn here, Face ID through expo-local-authentication)
 * → "Passkey saved". Without Face ID hardware (simulator, web) the sheet plays the design's timed
 * prototype so the flow can still be previewed. Routes: SecuritySettings (back, Not now, Done).
 */
type Step = 'intro' | 'sheet' | 'done';
const BENEFITS = [
  { key: 'phish', text: 'Can’t be phished or guessed', icon: 'key' },
  { key: 'sync', text: 'Syncs to your other Apple or Google devices', icon: 'sync' },
  { key: 'face', text: 'Your face never leaves your phone', icon: 'shield' },
] as const;

export default function PasskeySetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const username = useSession((s) => s.username);
  const [step, setStep] = useState<Step>('intro');
  const [ok, setOk] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const pulse = useSharedValue(1);
  useEffect(() => {
    if (step === 'sheet' && !ok && !reduce) pulse.set(withRepeat(withTiming(0.92, { duration: 450, easing: Easing.inOut(Easing.quad), reduceMotion: ReduceMotion.System }), -1, true));
    else pulse.set(withSpring(1, spring.snappy));
  }, [step, ok, reduce, pulse]);
  const scanStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.get() }] }));

  const finish = () => {
    setOk(true);
    // TODO(passkeys): wire to WebAuthn via Supabase — register the credential for poseclip.com here.
    security.set((s) => ({ passkeys: s.passkeys + 1 }));
    later(() => setStep('done'), 600);
  };

  const start = async () => {
    setOk(false);
    setStep('sheet');
    if (await biometricsAvailable()) {
      const r = await authenticateBiometric(`Save a passkey for “${username}”?`);
      if (r === 'success') finish();
      else setStep('intro');
    } else {
      later(finish, 1800); // prototype timing from the design
    }
  };

  return (
    <Screen>
      <ScreenScroll bottomBar={step === 'done' ? 100 : 142}>
        <Rise>
          <Header backHref="/SecuritySettings" />
          {step !== 'done' ? (
            <View style={{ paddingTop: 40, paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
              <View style={{ width: 120, height: 120, borderRadius: 30, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
                <FaceIdGlyph size={64} />
              </View>
              <Text size={32} weight={300} lineHeight={1.1} align="center" accessibilityRole="header">
                Sign in with{'\n'}just your face
              </Text>
              <Text size={15} lineHeight={1.5} color={color.body} align="center">
                A passkey lets you sign in to POSECLIP with Face ID, Touch ID or your phone’s PIN. No password, no waiting for an email.
              </Text>
              <View accessibilityRole="list" style={{ width: '100%', marginTop: 6, borderTopWidth: 1, borderTopColor: color.ink }}>
                {BENEFITS.map((b) => (
                  <View key={b.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, borderBottomWidth: 1, borderBottomColor: color.line }}>
                    <BenefitIcon kind={b.icon} />
                    <Text size={15} style={{ flex: 1 }}>
                      {b.text}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <View accessibilityLiveRegion="polite" style={{ paddingTop: 80, paddingHorizontal: 24, alignItems: 'center', gap: 14 }}>
              <View style={{ width: 120, height: 120, borderRadius: 30, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="check" size={54} color={color.paper} strokeWidth={1.8} />
              </View>
              <Text size={32} weight={300} accessibilityRole="header">
                Passkey saved
              </Text>
              <Text size={15} lineHeight={1.5} color={color.body} align="center">
                Next time, tap “Sign in with passkey” and look at your phone. You can still use an email link if you ever need to.
              </Text>
            </View>
          )}
        </Rise>
      </ScreenScroll>

      {step === 'intro' ? (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.paper, borderTopWidth: 1, borderTopColor: color.line, paddingTop: 12, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34) }}>
          <Button title="Create a passkey" onPress={() => void start()} style={{ height: 54, borderRadius: 27 }} />
          <Press accessibilityRole="link" accessibilityLabel="Not now" onPress={() => router.navigate('/SecuritySettings')} style={{ marginTop: 6, minHeight: 28, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={13} style={{ textDecorationLine: 'underline' }}>
              Not now
            </Text>
          </Press>
        </View>
      ) : null}
      {step === 'done' ? (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.paper, borderTopWidth: 1, borderTopColor: color.line, paddingTop: 12, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34) }}>
          <Button title="Done" href="/SecuritySettings" replace style={{ height: 54, borderRadius: 27 }} />
        </View>
      ) : null}

      {step === 'sheet' ? (
        <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
          <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(17,17,17,.45)' }} />
          <View
            accessibilityViewIsModal
            accessibilityLabel="Save passkey"
            style={{ position: 'absolute', left: 8, right: 8, bottom: Math.max(insets.bottom, 8), backgroundColor: '#F6F5F2', borderRadius: 28, paddingTop: 18, paddingHorizontal: 20, paddingBottom: 22, alignItems: 'center', gap: 10 }}
          >
            <Text size={12} color={color.sub}>
              System sheet · drawn by iOS or Android
            </Text>
            <View style={{ width: 52, height: 52, borderRadius: 12, backgroundColor: '#161615', alignItems: 'center', justifyContent: 'center' }}>
              <AngleClipMark size={30} ink={color.paper} arc={color.ember} weight={10} arcWeight={7} />
            </View>
            <Text size={17} weight={600} align="center">
              Save a passkey for “{username}”?
            </Text>
            <Text size={13} color={color.body} align="center">
              for poseclip.com · saved in iCloud Keychain
            </Text>
            <Animated.View style={[{ width: 84, height: 84, alignItems: 'center', justifyContent: 'center' }, scanStyle]}>
              <FaceIdGlyph size={58} color={ok ? color.success : color.ink} />
            </Animated.View>
            <Text accessibilityLiveRegion="polite" size={13} color={color.body} align="center">
              {ok ? 'Done' : 'Look at your iPhone to continue'}
            </Text>
          </View>
        </View>
      ) : null}
    </Screen>
  );
}

function BenefitIcon({ kind }: { kind: 'key' | 'sync' | 'shield' }) {
  const common = { fill: 'none', stroke: color.ink, strokeWidth: 1.5 };
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" accessible={false} importantForAccessibility="no">
      {kind === 'key' ? (
        <>
          <Circle cx={8} cy={12} r={4} {...common} />
          <Path d="M12 12h9 M18 12v3 M21 12v2" {...common} />
        </>
      ) : kind === 'sync' ? (
        <Path d="M3 12a9 9 0 0115-6.7L21 8 M21 3v5h-5 M21 12a9 9 0 01-15 6.7L3 16 M3 21v-5h5" {...common} />
      ) : (
        <Path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z" {...common} />
      )}
    </Svg>
  );
}
