import React, { useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import * as Notifications from 'expo-notifications';
import { Screen, Button } from '@/ui';
import { Text, Label, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';

/**
 * Start 5 · Camera & alerts (design/Permissions.dc.html).
 * Two steps with the phone's own permission prompts: camera and mic, then alerts.
 * After both, "Go to my feed" continues to the waitlist.
 */
const STEPS = [
  { step: 'Step 1 of 2', head: 'Pose needs your camera', body: 'We use it only when you shoot a look. Your six angles stay on your phone until you post.', cta: 'Allow camera and mic', icon: 'M3 8h4l2-3h6l2 3h4v11H3z M12 17a4 4 0 100-8 4 4 0 000 8z' },
  { step: 'Step 2 of 2', head: 'Know the second it drops', body: 'Get alerts for releases, collabs and launches from people and brands you follow. You choose which in Settings.', cta: 'Turn on alerts', icon: 'M6 16V11a6 6 0 0112 0v5l2 2H4z M10 20a2 2 0 004 0' },
];

async function askCamera() {
  try {
    const { VisionCamera } = await import('react-native-vision-camera');
    await VisionCamera.requestCameraPermission();
    await VisionCamera.requestMicrophonePermission();
  } catch {
    // Expo Go has no VisionCamera; the dev build does.
  }
}

async function askAlerts() {
  try {
    await Notifications.requestPermissionsAsync();
  } catch {
    // Permission prompts are unavailable on web.
  }
}

export default function PermissionsScreen() {
  const insets = useSafeAreaInsets();
  const [i, setI] = useState(0);
  const [finished, setFinished] = useState(false);
  const st = STEPS[i];

  const next = () => (i === 0 ? setI(1) : setFinished(true));
  const allow = async () => {
    if (i === 0) await askCamera();
    else await askAlerts();
    next();
  };

  return (
    <Screen>
      <View style={{ position: 'absolute', top: insets.top, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 6 }} accessible accessibilityLabel={st.step}>
        {[0, 1].map((d) => (
          <View key={d} style={{ width: i === d ? 22 : 8, height: 8, borderRadius: 4, backgroundColor: i === d ? color.ink : color.lineStrong }} />
        ))}
      </View>
      <View style={{ position: 'absolute', top: insets.top + 51, left: 24, right: 24, alignItems: 'center', gap: 16 }} accessibilityLiveRegion="polite">
        <View style={{ width: 180, height: 180, borderRadius: 90, backgroundColor: color.surface, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={88} height={88} viewBox="0 0 24 24" accessible={false}>
            <Path d={st.icon} fill="none" stroke={color.ink} strokeWidth={1} />
          </Svg>
        </View>
        <Label color={color.sub}>{st.step}</Label>
        <Display lineHeight={1.1} align="center" accessibilityRole="header">
          {st.head}
        </Display>
        <Text size={15} lineHeight={1.5} color={color.body} align="center">
          {st.body}
        </Text>
      </View>
      <View style={{ position: 'absolute', left: 20, right: 20, bottom: Math.max(insets.bottom, 34) + 2, gap: 8 }}>
        <Button title={finished ? 'Alerts are on' : st.cta} onPress={allow} style={{ height: 54, borderRadius: 27 }} />
        <Button title="Not now" variant="text" onPress={next} />
        {finished ? <Button title="Go to my feed" variant="outline" href="/Waitlist" /> : null}
      </View>
    </Screen>
  );
}
