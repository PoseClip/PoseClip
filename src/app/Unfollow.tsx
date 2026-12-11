import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Press, useSheetClose } from '@/ui';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CheckRow, MonoAvatar, SheetRoute, SheetTextLink } from '@/components/social';

/**
 * Designer · Unfollow sheet (design/Unfollow.dc.html).
 * Confirms unfollowing Maison Verre, or keeps the follow quieter (mute, alerts).
 * After "Unfollow" the sheet drops and a dark toast offers Undo; the scrim
 * still returns to the Designer page.
 */
const UNDO_MS = 5000;

export default function UnfollowScreen() {
  const [gone, setGone] = useState(false);
  const [mute, setMute] = useState(false);
  const [alerts, setAlerts] = useState(true);
  return (
    <SheetRoute title="Unfollow Maison Verre" under="/Designer" panelVisible={!gone} overlay={gone ? <UndoToast onUndo={() => setGone(false)} /> : null}>
      <Body mute={mute} alerts={alerts} onMute={setMute} onAlerts={setAlerts} onUnfollow={() => setGone(true)} />
    </SheetRoute>
  );
}

function Body({ mute, alerts, onMute, onAlerts, onUnfollow }: { mute: boolean; alerts: boolean; onMute: (v: boolean) => void; onAlerts: (v: boolean) => void; onUnfollow: () => void }) {
  const close = useSheetClose();
  return (
    <View style={{ gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <MonoAvatar mono="MV" size={52} fontSize={14} bg={color.ink} fg={color.paper} />
        <View style={{ flex: 1 }}>
          <Text size={20} weight={300} accessibilityRole="header">
            Unfollow Maison Verre?
          </Text>
          <Text size={12} color={color.sub}>
            Following since March · 3 pieces saved
          </Text>
        </View>
      </View>
      <Text size={14} lineHeight={1.5} color={color.body}>
        Their runway clips and new pieces will stop showing in your feed. Looks you’ve saved stay in your lookbooks.
      </Text>
      <View style={{ borderTopWidth: 1, borderTopColor: color.ink }}>
        <Label letterSpacing={1.5} color={color.sub} style={{ paddingTop: 12, paddingBottom: 4 }} accessibilityRole="header">
          Or keep following, but quieter
        </Label>
        <CheckRow title="Mute in feed" detail="Hide their posts, keep the follow" checked={mute} onChange={onMute} />
        <CheckRow title="Runway alerts" detail="Notify me when a show goes live" checked={alerts} onChange={onAlerts} />
      </View>
      <Button title="Unfollow" onPress={onUnfollow} />
      <SheetTextLink title={mute ? 'Save and keep following' : 'Keep following'} onPress={close} />
    </View>
  );
}

function UndoToast({ onUndo }: { onUndo: () => void }) {
  const insets = useSafeAreaInsets();
  const close = useSheetClose();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    timer.current = setTimeout(close, UNDO_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [close]);
  return (
    <View accessibilityLiveRegion="polite" style={{ position: 'absolute', left: 16, right: 16, bottom: Math.max(insets.bottom, 34), paddingVertical: 14, paddingHorizontal: 16, borderRadius: 14, backgroundColor: color.darkSurface, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
      <Text size={14} color={color.paper} style={{ flex: 1 }}>
        You unfollowed Maison Verre
      </Text>
      <Press accessibilityLabel="Undo" onPress={onUndo} style={{ height: 40, paddingHorizontal: 12, justifyContent: 'center' }}>
        <Label letterSpacing={2} color={color.paper} style={{ textDecorationLine: 'underline' }}>
          Undo
        </Label>
      </Press>
    </View>
  );
}
