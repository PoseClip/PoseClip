import React, { useState } from 'react';
import { Image, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Screen, ScreenScroll, Header, ScreenTitle, Press, Field, Chip, ChipRow } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { session, useSession } from '@/state/session';
import { initials } from '@/components/profile';

/**
 * Edit profile (design/EditProfile.dc.html): photo, name, handle, bio (150),
 * role and city, website, style tags. Save writes name and handle to the session
 * and returns to Profile. Change photo opens the phone's photo library.
 */
const TAGS = ['Tailoring', 'Streetwear', 'Minimal', 'Vintage', 'Runway', 'Denim', 'Sneakers', 'Quiet luxury'];
const BIO_MAX = 150;

export default function EditProfileScreen() {
  const router = useRouter();
  const sessionName = useSession((s) => s.displayName);
  const sessionHandle = useSession((s) => s.username);
  const [name, setName] = useState(sessionName);
  const [handle, setHandle] = useState(sessionHandle);
  const [bio, setBio] = useState('Tailoring, quietly. Every look shot from six angles.');
  const [roleCity, setRoleCity] = useState('Stylist · Brooklyn');
  const [website, setWebsite] = useState('noorwears.com');
  const [on, setOn] = useState<string[]>(['Tailoring', 'Minimal', 'Quiet luxury']);
  const [photo, setPhoto] = useState<string | null>(null);
  const over = bio.length > BIO_MAX;

  const pickPhoto = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.9 }).catch(() => null);
    if (res && !res.canceled && res.assets[0]) setPhoto(res.assets[0].uri);
  };
  const save = () => {
    session.set({ displayName: name.trim() || sessionName, username: handle.trim().replace(/^@/, '').toLowerCase() || sessionHandle });
    router.navigate('/Profile');
  };

  return (
    <Screen>
      <Header
        backHref="/Profile"
        right={
          <Press accessibilityLabel="Save" onPress={save} style={{ height: 36, paddingHorizontal: 16, marginRight: 8, borderRadius: 18, backgroundColor: color.ink, justifyContent: 'center' }}>
            <Label letterSpacing={2} color={color.paper}>
              Save
            </Label>
          </Press>
        }
      />
      <ScreenTitle title="Edit profile" />
      <ScreenScroll form>
        <Rise>
          <View style={{ alignItems: 'center', gap: 8, paddingTop: 20, paddingHorizontal: 16, paddingBottom: 6 }}>
            {photo ? (
              <Image source={{ uri: photo }} accessibilityLabel="Your profile photo" style={{ width: 96, height: 96, borderRadius: 48 }} />
            ) : (
              <View accessible={false} style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: color.oxblood, alignItems: 'center', justifyContent: 'center' }}>
                <Text size={28} weight={300} color={color.paper}>
                  {initials(name || sessionName)}
                </Text>
              </View>
            )}
            <Press accessibilityLabel="Change photo" onPress={() => void pickPhoto()} style={{ minHeight: 44, justifyContent: 'center' }}>
              <Text size={13} style={{ textDecorationLine: 'underline' }}>
                {photo ? 'Photo updated ✓' : 'Change photo'}
              </Text>
            </Press>
          </View>
          <View style={{ paddingHorizontal: 16, paddingBottom: 28, gap: 18 }}>
            <Field label="Name" value={name} onChangeText={setName} autoComplete="name" textContentType="name" style={{ height: 48 }} />
            <Field label="Handle" value={handle} onChangeText={setHandle} autoCapitalize="none" autoCorrect={false} hint={`poseclip.com/@${handle.replace(/^@/, '')}`} style={{ height: 48 }} />
            {/* A 3-row textarea (3 × 22.4 + 10 pt) with the count right-aligned beneath it, as designed. */}
            <View style={{ gap: 2 }}>
              <Field label="Bio" value={bio} onChangeText={setBio} multiline numberOfLines={3} textAlignVertical="top" style={{ height: undefined, minHeight: 77, paddingTop: 10, lineHeight: 22 }} />
              <Text size={12} color={over ? color.oxblood : color.sub} accessibilityLiveRegion="polite" style={{ alignSelf: 'flex-end' }}>
                {`${bio.length} / ${BIO_MAX}`}
              </Text>
            </View>
            <Field label="Role and city" value={roleCity} onChangeText={setRoleCity} style={{ height: 48 }} />
            <Field label="Website" value={website} onChangeText={setWebsite} autoCapitalize="none" keyboardType="url" textContentType="URL" style={{ height: 48 }} />
            <View style={{ gap: 10 }}>
              <Label color={color.sub} accessibilityRole="header">
                Your style
              </Label>
              <ChipRow role="list" accessibilityLabel="Your style">
                {TAGS.map((t) => {
                  const sel = on.includes(t);
                  return <Chip key={t} label={t} role="checkbox" selected={sel} onPress={() => setOn((s) => (sel ? s.filter((x) => x !== t) : [...s, t]))} style={{ height: 36, borderRadius: 18, borderColor: color.ink }} />;
                })}
              </ChipRow>
            </View>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
