import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Jost_300Light, Jost_400Regular, Jost_500Medium, Jost_600SemiBold } from '@expo-google-fonts/jost';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { color } from '@/theme/tokens';

void SplashScreen.preventAutoHideAsync();

/** Screens that are bottom sheets over the previous screen (design: scrim + sheet). */
const SHEET_SCREENS = ['Unfollow', 'Block', 'LookOptions', 'Report', 'ChatOptions', 'CancelOrder'];
/** Full-screen camera and live flows slide up as modals. */
const MODAL_SCREENS = ['Capture', 'AngleProof', 'GoLive', 'LiveHost', 'CoachCapture'];

export default function RootLayout() {
  const [loaded, error] = useFonts({ Jost_300Light, Jost_400Regular, Jost_500Medium, Jost_600SemiBold });

  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: color.darkSurface }}>
      <SafeAreaProvider>
        <KeyboardProvider>
          <Stack
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              animationDuration: 380,
              contentStyle: { backgroundColor: color.paper },
              gestureEnabled: true,
            }}
          >
            <Stack.Screen name="index" options={{ animation: 'none' }} />
            <Stack.Screen name="Splash" options={{ animation: 'fade', gestureEnabled: false }} />
            <Stack.Screen name="Welcome" options={{ animation: 'fade', gestureEnabled: false }} />
            <Stack.Screen name="Main" options={{ animation: 'fade' }} />
            <Stack.Screen name="Look" options={{ animation: 'fade' }} />
            <Stack.Screen name="Angles" options={{ animation: 'fade' }} />
            <Stack.Screen name="Runway" options={{ animation: 'fade' }} />
            <Stack.Screen name="Highlights" options={{ animation: 'fade' }} />
            <Stack.Screen name="Profile" options={{ animation: 'fade' }} />
            <Stack.Screen name="AppLock" options={{ animation: 'fade', gestureEnabled: false }} />
            <Stack.Screen name="Offline" options={{ animation: 'fade' }} />
            {SHEET_SCREENS.map((n) => (
              <Stack.Screen key={n} name={n} options={{ presentation: 'transparentModal', animation: 'none', contentStyle: { backgroundColor: 'transparent' } }} />
            ))}
            {MODAL_SCREENS.map((n) => (
              <Stack.Screen key={n} name={n} options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom', animationDuration: 610, contentStyle: { backgroundColor: color.darkSurface } }} />
            ))}
          </Stack>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
