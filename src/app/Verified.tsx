import React, { useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Screen, ScreenScroll, Header, Field, Button, BottomBar, Chip, Avatar, Icon } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH } from '@/components/social';
import { AttachButton } from '@/components/help';

/**
 * Get verified (design/Verified.dc.html).
 * Badge preview card, Apply · In review · Verified status bar, "I'm applying as"
 * (Designer · Brand · Seller · Stylist), brand name and shop fields, proof-of-business
 * upload through the phone's picker, the requirements checklist and Submit for review
 * (→ "Application sent · Edit", status moves to In review). Back goes to Help.
 * Search params: `sent=1` previews the submitted state.
 */
const TYPES = ['Designer', 'Brand', 'Seller', 'Stylist'];
const STEPS = ['Apply', 'In review', 'Verified'];
const REQS: { label: string; done: boolean }[] = [
  { label: 'Brand name matches your profile', done: true },
  { label: 'Website or shop link', done: false },
  { label: 'Proof of business', done: false },
  { label: 'At least 3 pieces tagged in looks', done: true },
];
const BAR_HEIGHT = 118;

export default function VerifiedScreen() {
  const params = useLocalSearchParams<{ sent?: string }>();
  const [type, setType] = useState('Designer');
  const [brand, setBrand] = useState('Lune Atelier');
  const [site, setSite] = useState('');
  const [proof, setProof] = useState<string | null>(null);
  const [sent, setSent] = useState(params.sent === '1');
  const cur = sent ? 1 : 0;

  const upload = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
      if (!res.canceled && res.assets[0]) setProof(res.assets[0].fileName ?? 'business-registration.pdf');
    } catch {
      setProof('business-registration.pdf');
    }
  };

  const reqs = REQS.map((r) => ({ ...r, done: r.done || (r.label === 'Website or shop link' && site.trim().length > 0) || (r.label === 'Proof of business' && !!proof) }));

  return (
    <Screen>
      <Header
        backHref="/Help"
        center={null}
        right={
          <Label letterSpacing={1.5} color={color.sub} style={{ marginRight: 12 }}>
            Verification
          </Label>
        }
      />
      <ScreenScroll form bottomBar={BAR_HEIGHT}>
        <Rise>
          <View style={{ marginTop: 4, marginHorizontal: 16, paddingVertical: 22, paddingHorizontal: 18, backgroundColor: color.darkSurface, borderRadius: 18, gap: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View accessible={false} style={{ width: 56, height: 56 }}>
                <Avatar initials="LA" size={56} bg={color.sand} fg={color.ink} />
                <View style={{ position: 'absolute', right: -4, bottom: -4, width: 24, height: 24, borderRadius: 12, backgroundColor: color.paper, borderWidth: 3, borderColor: color.darkSurface, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={11} color={color.darkSurface} strokeWidth={3.4} />
                </View>
              </View>
              <View>
                <Text size={18} color={color.paper}>
                  Lune Atelier
                </Text>
                <Text size={12} color="#C9C9C3">
                  Preview of your badge
                </Text>
              </View>
            </View>
            <Display size={30} lineHeight={1.1} color={color.paper} accessibilityRole="header">
              Get the check.{'\n'}Own every tag.
            </Display>
            <Text size={13} lineHeight={1.5} color="#D6D6D1">
              Verified designers and sellers confirm tags on their pieces, show up in Designers to Know, and can sell straight from any look.
            </Text>
          </View>

          <View accessibilityLabel="Status" accessibilityLiveRegion="polite" style={{ marginTop: 20, marginHorizontal: 16, flexDirection: 'row', gap: 6 }}>
            {STEPS.map((s, i) => (
              <View key={s} style={{ flex: 1, gap: 6 }}>
                <View style={{ height: 3, backgroundColor: i <= cur ? color.ink : color.line }} />
                <Label letterSpacing={1.2} weight={i === cur ? 600 : 400} color={i === cur ? color.ink : color.sub}>
                  {s}
                </Label>
              </View>
            ))}
          </View>

          <View style={{ marginTop: 22, marginHorizontal: 16 }}>
            <Label letterSpacing={1.5}>I’m applying as</Label>
            <View accessibilityRole="radiogroup" accessibilityLabel="I’m applying as" style={{ flexDirection: 'row', gap: 6, marginTop: 10 }}>
              {TYPES.map((t) => (
                <Chip key={t} label={t} selected={type === t} onPress={() => setType(t)} style={{ flex: 1, height: 40, borderRadius: 20, paddingHorizontal: 4 }} />
              ))}
            </View>
          </View>

          <View style={{ marginTop: 20, marginHorizontal: 16, gap: 16 }}>
            <Field label="Registered brand name" value={brand} onChangeText={setBrand} style={{ height: 42 }} />
            <Field label="Website or online shop" placeholder="https://" value={site} onChangeText={setSite} keyboardType="url" autoCapitalize="none" autoCorrect={false} style={{ height: 42 }} />
            <AttachButton icon="upload" minHeight={76} label={proof ? `${proof} ✓ · tap to replace` : 'Upload proof of business'} hint="Registration, invoice or press · PDF or photo" attached={!!proof} onPress={upload} />
          </View>

          <View accessibilityLabel="Requirements" style={{ marginTop: 22, marginHorizontal: 16, marginBottom: 24, borderTopWidth: 1, borderTopColor: color.ink }}>
            {reqs.map((r) => (
              <View key={r.label} accessibilityLabel={`${r.label}, ${r.done ? 'Done' : 'Needed'}`} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, borderBottomWidth: 1, borderBottomColor: color.line }}>
                <View style={{ width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: r.done ? color.ink : 'transparent', borderWidth: r.done ? 0 : 1.5, borderColor: '#8E8E88' }}>
                  {r.done ? <Glyph d={GLYPH.check} size={10} color={color.paper} strokeWidth={3.6} /> : null}
                </View>
                <Text size={14} style={{ flex: 1 }}>
                  {r.label}
                </Text>
                <Text size={11} color={color.sub}>
                  {r.done ? 'Done' : 'Needed'}
                </Text>
              </View>
            ))}
          </View>
        </Rise>
      </ScreenScroll>

      <BottomBar style={{ paddingHorizontal: 16, gap: 6 }}>
        <Button title={sent ? 'Application sent · Edit' : 'Submit for review'} variant={sent ? 'outline' : 'filled'} style={{ height: 50, borderRadius: 25 }} haptic={!sent ? 'light' : undefined} onPress={() => setSent((v) => !v)} />
        <Text size={11} color={color.sub} align="center">
          Reviews usually take 2–3 business days.
        </Text>
      </BottomBar>
    </Screen>
  );
}
