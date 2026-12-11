import React, { useEffect, useRef, useState } from 'react';
import { Platform, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { security, TwoStepMethod } from '@/components/security';

/**
 * Two-step verification (design/TwoStep.dc.html).
 * Choose a code method → enter the 6-digit code (tap the boxes to type; the dashed button types
 * the design's prototype code) → backup codes. "I've saved them" turns two-step on in the
 * security store. Routes: SecuritySettings (back, I've saved them).
 */
type Step = 'choose' | 'verify' | 'codes';
const METHODS: { name: TwoStepMethod; note: string }[] = [
  { name: 'Authenticator app', note: 'Google Authenticator, 1Password, Authy. Works offline. Recommended.' },
  { name: 'Text message', note: 'A code by SMS to ••• ••• 4417. Easier, less secure.' },
];
const BACKUP_CODES = ['4821-7730', '9015-2268', '3367-8841', '7702-1953', '6148-0327', '2589-6614', '8830-4471', '1196-5508'];
const PROTOTYPE_CODE = '305918';
const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export default function TwoStepScreen() {
  const insets = useSafeAreaInsets();
  const [m, setM] = useState(0);
  const [step, setStep] = useState<Step>('choose');
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stopTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };
  useEffect(() => stopTimer, []);

  const isApp = m === 0;

  // Six digits entered → backup codes, as the design does after the prototype fill.
  useEffect(() => {
    if (step !== 'verify' || code.length < 6) return;
    const t = setTimeout(() => setStep('codes'), 400);
    return () => clearTimeout(t);
  }, [code, step]);

  const fill = () => {
    stopTimer();
    input.current?.blur();
    setCode('');
    let n = 0;
    timer.current = setInterval(() => {
      n += 1;
      setCode(PROTOTYPE_CODE.slice(0, n));
      if (n >= 6) stopTimer();
    }, 160);
  };

  const copy = async () => {
    await Clipboard.setStringAsync(BACKUP_CODES.join('\n')).catch(() => undefined);
    setCopied(true);
  };

  return (
    <Screen>
      <ScreenScroll bottomBar={step === 'choose' ? 108 : undefined} form={step === 'verify'}>
        <Rise>
          <Header backHref="/SecuritySettings" />
          {step === 'choose' ? (
            <>
              <ScreenTitle title="Two-step verification" />
              <Text size={15} lineHeight={1.5} style={{ marginTop: 14, marginHorizontal: 16, marginBottom: 6 }}>
                When you sign in on a new phone, we’ll also ask for a 6-digit code. Pick where it comes from.
              </Text>
              <View accessibilityRole="radiogroup" accessibilityLabel="Code method" style={{ paddingHorizontal: 16 }}>
                {METHODS.map((x, i) => {
                  const on = m === i;
                  return (
                    <Press key={x.name} accessibilityRole="radio" accessibilityState={{ checked: on }} pressScale={1} onPress={() => setM(i)} style={{ minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
                      <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: on ? 6 : 1.5, borderColor: on ? color.ink : color.muted }} />
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text size={15}>{x.name}</Text>
                        <Text size={12} color={color.sub}>
                          {x.note}
                        </Text>
                      </View>
                    </Press>
                  );
                })}
              </View>
            </>
          ) : null}

          {step === 'verify' ? (
            <>
              <ScreenTitle title="Enter the code" />
              <View style={{ padding: 16, gap: 16 }}>
                <Text size={15} lineHeight={1.5}>
                  {isApp ? 'Add POSECLIP to your authenticator app, then type the 6-digit code it shows.' : 'We texted a code to ••• ••• 4417. It works for 10 minutes.'}
                </Text>
                {isApp ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                    <QrPlaceholder />
                    <Text size={13} lineHeight={1.5} color={color.body} style={{ flex: 1 }}>
                      Scan with your authenticator app, or enter this key:{'\n'}
                      <Text size={13} lineHeight={1.5} weight={500} letterSpacing={1}>
                        PCLP 7K2Q 9WXM
                      </Text>
                    </Text>
                  </View>
                ) : null}
                <Press accessibilityLabel="6-digit code" accessibilityValue={{ text: code || 'empty' }} pressScale={1} onPress={() => input.current?.focus()} style={{ flexDirection: 'row', gap: 8 }}>
                  {Array.from({ length: 6 }, (_, i) => (
                    <View key={i} style={{ flex: 1, height: 56, borderRadius: 10, borderWidth: 1.5, borderColor: i === code.length ? color.ink : color.lineStrong, alignItems: 'center', justifyContent: 'center' }}>
                      <Text size={24} lineHeight={1}>
                        {code[i] ?? ''}
                      </Text>
                    </View>
                  ))}
                  <TextInput
                    ref={input}
                    value={code}
                    onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))}
                    keyboardType="number-pad"
                    textContentType="oneTimeCode"
                    autoComplete="one-time-code"
                    maxLength={6}
                    accessible={false}
                    style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
                  />
                </Press>
                <Button title="Prototype: type the code" variant="outline" onPress={fill} style={{ borderStyle: 'dashed' }} />
              </View>
            </>
          ) : null}

          {step === 'codes' ? (
            <>
              <ScreenTitle title="Two-step is on" />
              <View style={{ padding: 16, gap: 14 }}>
                <Text size={15} lineHeight={1.5}>
                  Save these backup codes somewhere safe. Each one works once if you lose your phone.
                </Text>
                <View accessibilityLabel={`Backup codes: ${BACKUP_CODES.join(', ')}`} style={{ flexDirection: 'row', flexWrap: 'wrap', padding: 14, backgroundColor: color.surface, rowGap: 8 }}>
                  {BACKUP_CODES.map((c) => (
                    <Text key={c} size={16} letterSpacing={1.5} style={{ width: '50%', fontFamily: MONO }}>
                      {c}
                    </Text>
                  ))}
                </View>
                <Button title={copied ? 'Copied' : 'Copy codes'} variant="outline" onPress={() => void copy()} />
                <Button title="I’ve saved them" href="/SecuritySettings" replace onPress={() => security.set({ twoStep: METHODS[m].name })} style={{ height: 54, borderRadius: 27 }} />
              </View>
            </>
          ) : null}
        </Rise>
      </ScreenScroll>

      {step === 'choose' ? (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.paper, borderTopWidth: 1, borderTopColor: color.line, paddingTop: 12, paddingHorizontal: 16, paddingBottom: Math.max(insets.bottom, 34) }}>
          <Button
            title="Continue"
            onPress={() => {
              setCode('');
              setStep('verify');
            }}
            style={{ height: 54, borderRadius: 27 }}
          />
        </View>
      ) : null}
    </Screen>
  );
}

/** The design's checkerboard stand-in for the setup QR code: 8 × 8 cells of 15 pt in an 8 pt white frame. */
function QrPlaceholder() {
  return (
    <View accessibilityLabel="Setup QR code" style={{ padding: 8, backgroundColor: color.paper, borderWidth: 1, borderColor: color.line }}>
      <View style={{ width: 120, height: 120, flexDirection: 'row', flexWrap: 'wrap' }}>
        {Array.from({ length: 64 }, (_, i) => {
          const r = Math.floor(i / 8);
          const c = i % 8;
          return <View key={i} style={{ width: 15, height: 15, backgroundColor: (r + c) % 2 === 0 ? color.ink : color.paper }} />;
        })}
      </View>
    </View>
  );
}
