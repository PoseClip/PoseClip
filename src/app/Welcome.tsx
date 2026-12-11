import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, Button, Wordmark, Figure, Press } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useRouter } from 'expo-router';

/**
 * Start 1 · Welcome (design/Welcome.dc.html).
 * A figure turns through Front, 3/4, Side, Back and Walk every second over the
 * stone backdrop and dark stage. Create account, I have an account, Browse as a guest.
 */
const SEQ = ['Front', '3/4', 'Side', 'Back', 'Walk'] as const;

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SEQ.length), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <Screen background={color.stone}>
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '40%', backgroundColor: color.darkStage }} />

      <Hero style={{ position: 'absolute', top: 160, bottom: 330, left: 0, right: 0, alignItems: 'center', justifyContent: 'flex-end' }}>
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <FigureFill angle={SEQ[i]} />
        </View>
      </Hero>

      <Rise style={{ position: 'absolute', top: insets.top + 1, left: 0, right: 0, alignItems: 'center' }}>
        <Wordmark variant="welcome" />
        <Label letterSpacing={2.2} color="#2E2E2B" style={{ marginTop: 8 }}>
          Every outfit · Every angle
        </Label>
      </Rise>
      <Label letterSpacing={1.5} style={{ position: 'absolute', right: 18, top: 330 }} accessibilityLiveRegion="polite">
        {SEQ[i]}
      </Label>

      <Rise style={{ position: 'absolute', left: 20, right: 20, bottom: Math.max(insets.bottom, 34), gap: 12 }}>
        <Text size={30} weight={300} lineHeight={1.1} color={color.paper} accessibilityRole="header">
          Shoot your look once.{'\n'}Show it from every side.
        </Text>
        <Text size={14} lineHeight={1.5} color="#E2E2DE" style={{ marginBottom: 6 }}>
          A digital magazine of outfits, runway clips and model reels, where every piece is tagged to its designer.
        </Text>
        <Button title="Create account" variant="filledLight" href="/SignUp" />
        <Button title="I have an account" variant="outlineLight" href="/Login" />
        <Press accessibilityRole="link" onPress={() => router.replace('/Main')} style={{ height: 36, alignItems: 'center', justifyContent: 'center' }}>
          <Text size={12} color="#E2E2DE" style={{ textDecorationLine: 'underline' }}>
            Browse as a guest
          </Text>
        </Press>
      </Rise>
    </Screen>
  );
}

/** The figure sized to the stage it sits in. */
function FigureFill({ angle }: { angle: (typeof SEQ)[number] }) {
  const [h, setH] = useState(0);
  return (
    <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }} onLayout={(e) => setH(e.nativeEvent.layout.height)}>
      {h > 0 ? <Figure angle={angle} height={h} /> : null}
    </View>
  );
}
