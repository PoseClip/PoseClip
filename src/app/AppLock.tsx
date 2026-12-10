import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSpring, withTiming } from 'react-native-reanimated';
import { Screen, Button, Press, AngleClipMark } from '@/ui';
import { spring } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useSession } from '@/state/session';
import { FaceIdGlyph, Keypad, PasscodeDots, authenticateBiometric, hasPasscode, verifyPasscode, PASSCODE_LENGTH, PROTOTYPE_PASSCODE } from '@/components/security';

/**
 * Locked · Face ID or passcode (design/AppLock.dc.html).
 * Dark lock screen shown when POSECLIP reopens with app lock on. Face ID runs through the
 * phone's own prompt (expo-local-authentication); when it fails, isn't available or the member
 * asks, the 6-digit app passcode takes over. Five wrong passcodes send them back to sign in.
 * Routes: Main (unlocked), Login (forgot passcode).
 */
const MAX_TRIES = 5;
type Mode = 'face' | 'pass' | 'open';

export default function AppLockScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const username = useSession((s) => s.username);
  const [mode, setMode] = useState<Mode>('face');
  const [scanning, setScanning] = useState(false);
  const [faceFail, setFaceFail] = useState(false);
  const [cur, setCur] = useState('');
  const [tries, setTries] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [prototype, setPrototype] = useState(false);
  const checking = useRef(false);
  const mounted = useRef(true);
  useEffect(
    () => () => {
      mounted.current = false;
    },
    [],
  );
  const bottom = Math.max(insets.bottom, 34);

  useEffect(() => {
    let alive = true;
    void hasPasscode().then((set) => alive && setPrototype(!set));
    return () => {
      alive = false;
    };
  }, []);

  // The glyph breathes between 90% and 100% while Face ID is looking.
  const pulse = useSharedValue(1);
  useEffect(() => {
    if (scanning && !reduce) pulse.set(withRepeat(withTiming(0.9, { duration: 450, easing: Easing.inOut(Easing.quad), reduceMotion: ReduceMotion.System }), -1, true));
    else pulse.set(withSpring(1, spring.snappy));
  }, [scanning, reduce, pulse]);
  const glyphStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.get() }] }));

  const tryFace = useCallback(async () => {
    if (scanning) return;
    setScanning(true);
    setFaceFail(false);
    const r = await authenticateBiometric('Unlock POSECLIP');
    setScanning(false);
    if (r === 'success') setMode('open');
    else if (r === 'unavailable' || r === 'fallback') {
      setCur('');
      setMode('pass');
    } else if (r === 'failed') setFaceFail(true);
  }, [scanning]);

  const press = (d: string) => {
    if (checking.current || cur.length >= PASSCODE_LENGTH || tries >= MAX_TRIES) return;
    const next = cur + d;
    setCur(next);
    if (next.length === PASSCODE_LENGTH) {
      checking.current = true;
      setTimeout(async () => {
        const ok = await verifyPasscode(next);
        checking.current = false;
        if (!mounted.current) return;
        if (ok) setMode('open');
        else {
          setCur('');
          setTries((t) => t + 1);
          setShakeKey((k) => k + 1);
        }
      }, 180);
    }
  };

  const left = MAX_TRIES - tries;
  const msg = tries >= MAX_TRIES ? 'Too many tries. Sign in again with your email link.' : tries ? `Wrong passcode. ${left} ${left === 1 ? 'try' : 'tries'} left.` : prototype ? `Prototype passcode: ${PROTOTYPE_PASSCODE}` : '';
  const faceText = scanning ? 'Looking for you…' : faceFail ? 'Face not recognized. Try again or use your passcode.' : 'Look at your phone to unlock';

  return (
    <Screen dark background="#161615">
      <Svg pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} width="100%" height="100%" aria-hidden>
        <Defs>
          <LinearGradient id="lock" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={color.darkStage} />
            <Stop offset="1" stopColor="#161615" />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#lock)" />
      </Svg>

      <View style={{ position: 'absolute', top: insets.top + 31, left: 0, right: 0, alignItems: 'center', gap: 12 }} accessibilityRole="header" accessibilityLabel={`POSECLIP. Locked, ${username}`}>
        <AngleClipMark size={56} ink={color.paper} arc={color.ember} weight={9} arcWeight={6} />
        <Text size={14} weight={500} letterSpacing={6} color={color.paper}>
          POSECLIP
        </Text>
        <Text size={13} color={color.stone}>
          Locked · {username}
        </Text>
      </View>

      {mode === 'face' ? (
        <>
          <View accessibilityLiveRegion="polite" style={{ position: 'absolute', top: insets.top + 271, left: 24, right: 24, alignItems: 'center', gap: 14 }}>
            <Animated.View style={[{ width: 110, height: 110, alignItems: 'center', justifyContent: 'center' }, glyphStyle]}>
              <FaceIdGlyph size={72} color={faceFail && !scanning ? color.ember : color.paper} />
            </Animated.View>
            <Text size={15} color={color.paper} align="center">
              {faceText}
            </Text>
          </View>
          <View style={{ position: 'absolute', left: 24, right: 24, bottom: bottom + 16, gap: 8 }}>
            <Button title="Unlock with Face ID" variant="filledLight" onPress={() => void tryFace()} disabled={scanning} style={{ height: 54, borderRadius: 27 }} />
            <Press
              accessibilityLabel="Use passcode"
              onPress={() => {
                setCur('');
                setMode('pass');
              }}
              style={{ height: 48, alignItems: 'center', justifyContent: 'center' }}
            >
              <Text size={13} color={color.paper} style={{ textDecorationLine: 'underline' }}>
                Use passcode
              </Text>
            </Press>
          </View>
        </>
      ) : null}

      {mode === 'pass' ? (
        <>
          <View style={{ position: 'absolute', top: insets.top + 191, left: 24, right: 24, alignItems: 'center', gap: 12 }}>
            <Text size={18} color={color.paper} accessibilityRole="header">
              Enter passcode
            </Text>
            <Text accessibilityLiveRegion="polite" size={13} color={tries ? color.ember : color.stone} align="center" style={{ minHeight: 18 }}>
              {msg}
            </Text>
            <PasscodeDots filled={cur.length} on={color.paper} off="rgba(255,255,255,.6)" shakeKey={shakeKey} />
          </View>
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: bottom + 52 }}>
            <Keypad
              onDark
              disabled={tries >= MAX_TRIES}
              onDigit={press}
              onDelete={() => setCur((c) => c.slice(0, -1))}
              leftSlot={
                <Press accessibilityLabel="Use Face ID" onPress={() => setMode('face')} style={{ width: 76, height: 76, alignItems: 'center', justifyContent: 'center' }}>
                  <FaceIdGlyph size={30} color={color.paper} />
                </Press>
              }
            />
          </View>
          <Press accessibilityRole="link" accessibilityLabel="Forgot passcode? Sign in again" onPress={() => router.replace('/Login')} style={{ position: 'absolute', left: 0, right: 0, bottom, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Text size={12} color={color.stone} style={{ textDecorationLine: 'underline' }}>
              Forgot passcode? Sign in again
            </Text>
          </Press>
        </>
      ) : null}

      {mode === 'open' ? (
        <View accessibilityLiveRegion="polite" style={{ position: 'absolute', left: 24, right: 24, bottom: bottom + 16 }}>
          <Button title="Unlocked · open feed" variant="filledLight" href="/Main" replace style={{ height: 54, borderRadius: 27 }} />
        </View>
      ) : null}
    </Screen>
  );
}
