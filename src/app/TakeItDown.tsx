import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen, ScreenScroll, Header, Field, Button, BottomBar, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH } from '@/components/social';
import { TextArea, InlineLink, mailTo } from '@/components/help';
import { TAKE_IT_DOWN_HOURS } from '@/lib/rules/account';

/**
 * Take It Down (design/TakeItDown.dc.html).
 * Request to remove an intimate image: who's asking, where it is, the good-faith
 * statement, how to reach you and a typed signature. Validation copy as designed;
 * on success the receipt card, the four-step timeline and the StopNCII / safety@ note.
 * Send removal request → done state; Done → /Help. Back goes to Help.
 * Search params: `state=done` previews the receipt. Removal deadline = now + TAKE_IT_DOWN_HOURS.
 */
const WHOS = [
  { id: 'me', label: 'It’s me in the image' },
  { id: 'for', label: 'I’m acting for the person in it (parent, guardian, lawyer)' },
];
const BAR_HEIGHT = 112;

const stamp = (d: Date) => d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

export default function TakeItDownScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ state?: string }>();
  const [who, setWho] = useState('me');
  const [link, setLink] = useState('');
  const [desc, setDesc] = useState('');
  const [good, setGood] = useState(false);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sig, setSig] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState(params.state === 'done');
  const [received] = useState(() => new Date());
  const deadline = new Date(received.getTime() + TAKE_IT_DOWN_HOURS * 3_600_000);

  const submit = () => {
    const e = !link.trim() ? 'Add a link so we can find it.' : !good ? 'Tick the statement to continue.' : !/.+@.+\..+/.test(email) ? 'Add an email so we can update you.' : !sig.trim() ? 'Type your full name to sign.' : '';
    setErr(e);
    if (!e) setDone(true);
  };
  const clear = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setErr('');
  };

  const steps: { d: string; t: string; done: boolean }[] = [
    { d: stamp(received), t: 'Request received and hidden from view', done: true },
    { d: `Within ${TAKE_IT_DOWN_HOURS} hours`, t: 'Removed, with every copy we can find', done: false },
    { d: 'After removal', t: 'Blocked from being posted again on POSECLIP', done: false },
    { d: 'Any time', t: 'The account that posted it faces suspension', done: false },
  ];

  return (
    <Screen>
      <Header backHref="/Help" />
      <ScreenScroll form bottomBar={BAR_HEIGHT}>
        <Rise>
          <View style={{ paddingTop: 4, paddingHorizontal: 16, paddingBottom: 14 }}>
            <Label color={color.sub}>Take It Down</Label>
            <Display size={32} accessibilityRole="header" style={{ marginTop: 4 }}>
              Remove an intimate image
            </Display>
            <Text size={14} lineHeight={1.45} color={color.body} style={{ marginTop: 8 }}>
              If someone posted a nude or sexual photo or video of you, real or AI-made, without your consent, we remove it and any copies within {TAKE_IT_DOWN_HOURS} hours of your request. You don’t need a POSECLIP account.
            </Text>
          </View>

          {!done ? (
            <View style={{ paddingHorizontal: 16, paddingBottom: 16, gap: 14 }}>
              <StepHead>1 · Who’s asking</StepHead>
              <View accessibilityRole="radiogroup" accessibilityLabel="Who is asking" style={{ gap: 6 }}>
                {WHOS.map((o) => {
                  const on = who === o.id;
                  return (
                    <Press key={o.id} accessibilityRole="radio" accessibilityLabel={o.label} accessibilityState={{ checked: on, selected: on }} pressScale={1} onPress={() => setWho(o.id)} style={{ minHeight: 44, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: on ? color.ink : color.lineStrong, backgroundColor: on ? color.ink : color.paper }}>
                      <Text size={14} color={on ? color.paper : color.ink}>
                        {o.label}
                      </Text>
                    </Press>
                  );
                })}
              </View>

              <StepHead>2 · Where it is</StepHead>
              <Field label="Link to the look, clip or profile" placeholder="poseclip.com/look/…" value={link} onChangeText={clear(setLink)} keyboardType="url" autoCapitalize="none" autoCorrect={false} style={{ height: 48 }} />
              <TextArea label="Anything that helps us find it (optional)" labelColor={color.sub} placeholder="e.g. third photo, posted Nov 28" value={desc} onChangeText={setDesc} minHeight={64} containerStyle={{ gap: 2 }} style={{ paddingVertical: 10 }} />

              <StepHead>3 · Your statement</StepHead>
              <Press
                accessibilityRole="checkbox"
                accessibilityState={{ checked: good }}
                accessibilityLabel="I believe in good faith that this image shows me (or the person I’m acting for) and was posted without consent."
                pressScale={1}
                onPress={() => {
                  setGood((v) => !v);
                  setErr('');
                }}
                style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}
              >
                <View style={{ width: 22, height: 22, borderRadius: 6, marginTop: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: good ? color.ink : 'transparent', borderWidth: good ? 0 : 1.5, borderColor: color.muted }}>
                  {good ? <Glyph d={GLYPH.check} size={14} color={color.paper} strokeWidth={2.4} /> : null}
                </View>
                <Text size={13} lineHeight={1.5} style={{ flex: 1 }}>
                  I believe in good faith that this image shows me (or the person I’m acting for) and was posted without consent.
                </Text>
              </Press>

              <StepHead>4 · How to reach you</StepHead>
              <Field label="Email" placeholder="you@example.com" value={email} onChangeText={clear(setEmail)} keyboardType="email-address" autoCapitalize="none" autoComplete="email" style={{ height: 48 }} />
              <Field label="Phone (optional)" value={phone} onChangeText={setPhone} keyboardType="phone-pad" autoComplete="tel" style={{ height: 48 }} />
              <Field label="Type your full name to sign" value={sig} onChangeText={clear(setSig)} autoComplete="name" style={{ height: 48 }} />
              <Text size={12} lineHeight={1.5} color={color.sub}>
                We only use this to handle your request. We never show it to the person who posted, and we don’t ask you to send the image.
              </Text>
              <Text size={13} color={color.oxblood} accessibilityLiveRegion="assertive" accessibilityRole="alert" style={{ minHeight: 18 }}>
                {err}
              </Text>
            </View>
          ) : (
            <View style={{ paddingHorizontal: 16, paddingBottom: 16, gap: 14 }}>
              <View accessibilityLiveRegion="polite" style={{ padding: 16, borderRadius: 16, backgroundColor: '#EAF4EE' }}>
                <Text size={16} weight={500} color="#1F5A38">
                  Request TID-0042 received
                </Text>
                <Text size={14} lineHeight={1.5} color="#1F5A38">
                  We’ve hidden it while we check. It will be removed by {stamp(deadline)} at the latest. We’ll email {email || 'you'} at each step.
                </Text>
              </View>
              <View style={{ paddingLeft: 16, borderLeftWidth: 1.5, borderLeftColor: color.lineStrong }}>
                {steps.map((s) => (
                  <View key={s.t} style={{ paddingBottom: 14 }}>
                    <View style={{ position: 'absolute', left: -22, top: 3, width: 11, height: 11, borderRadius: 6, backgroundColor: s.done ? color.ink : color.paper, borderWidth: s.done ? 0 : 1.5, borderColor: color.muted }} />
                    <Text size={12} color={color.sub}>
                      {s.d}
                    </Text>
                    <Text size={14}>{s.t}</Text>
                  </View>
                ))}
              </View>
              <Text size={13} lineHeight={1.5} color={color.body}>
                To stop it spreading on other sites too, you can use StopNCII.org, which blocks images using a fingerprint, so the image never leaves your phone. You can also email <InlineLink size={13} color={color.body} onPress={() => mailTo('safety@poseclip.com')}>safety@poseclip.com</InlineLink>. If you’re in danger, call 911.
              </Text>
            </View>
          )}
        </Rise>
      </ScreenScroll>

      <BottomBar style={{ paddingHorizontal: 16 }}>
        {!done ? (
          <Button title="Send removal request" variant="oxblood" style={{ height: 54, borderRadius: 27 }} haptic="medium" onPress={submit} />
        ) : (
          <Button title="Done" variant="outline" onPress={() => router.navigate('/Help')} />
        )}
      </BottomBar>
    </Screen>
  );
}

/** "1 · Who’s asking": tracked label with the ink rule above it. */
function StepHead({ children }: { children: string }) {
  return (
    <Label color={color.sub} accessibilityRole="header" style={{ paddingTop: 8, borderTopWidth: 1, borderTopColor: color.ink }}>
      {children}
    </Label>
  );
}
