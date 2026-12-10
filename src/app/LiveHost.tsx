import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, BottomBar, Button } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { LiveChat } from '@/components/runway';
import { useCamera, useScreenFocused } from '@/components/capture';
import { HostStage, HostControls, HostStat, PinPieceRow, ChatModRow, LIVE_PIECES, HOST_CHAT, HOST_DEAL_RATE, HOST_DEAL_SECONDS, formatClock, pct } from '@/components/live';

/**
 * The host's live view (design/LiveHost.dc.html). A full-screen modal.
 * Top: the camera (VisionCamera via useCamera; the design's dark stage and figure
 * when mocked) with LIVE, the running clock, viewers ticking up, flip camera and Mic on/off,
 * and the newest chat as viewers see it. Below: Sales / Orders / Deal ends, pin a piece,
 * and the chat to answer or hide. Bottom: start/end the 15% deal, End live → /LiveSummary.
 *
 * Search params: `mock=1` draws the placeholder stage even when a camera is available.
 * Additions to the design (from the brief): the flip-camera button and the LiveChat overlay.
 */
export default function LiveHostScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { mock } = useLocalSearchParams<{ mock?: string }>();
  const focused = useScreenFocused();
  const camera = useCamera({ forceMock: mock === '1', active: focused });

  const [secs, setSecs] = useState(724);
  const [viewers, setViewers] = useState(1284);
  const [muted, setMuted] = useState(false);
  const [pin, setPin] = useState('blazer');
  const [hidden, setHidden] = useState<string[]>([]);
  const [answered, setAnswered] = useState<string[]>([]);
  const [dealEndsAt, setDealEndsAt] = useState<number | null>(2 * HOST_DEAL_SECONDS);

  useEffect(() => {
    const t = setInterval(() => {
      setSecs((s) => s + 1);
      setViewers((v) => v + (Math.random() < 0.4 ? 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const dealOn = dealEndsAt !== null;
  const dealLeft = dealOn ? formatClock(Math.max(0, dealEndsAt - secs)) : 'Off';
  const stageH = 330 - 59 + insets.top;
  const barH = 66 + Math.max(insets.bottom, 16);
  const overlay = HOST_CHAT.filter((m) => !hidden.includes(m.who)).map((m) => ({ id: m.who, who: m.who, text: m.text }));

  return (
    <Screen dark background={color.paper}>
      <HostStage camera={camera} style={{ height: stageH }}>
        <HostControls
          clock={formatClock(secs)}
          viewers={viewers}
          muted={muted}
          onToggleMute={() => setMuted(!muted)}
          onFlip={camera.flip}
          style={{ position: 'absolute', top: insets.top, left: 14, right: 14 }}
        />
        <LiveChat messages={overlay} visible={2} style={{ position: 'absolute', left: 14, bottom: 12, maxWidth: '62%' }} />
      </HostStage>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: barH + 12 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: color.ink }}>
          <HostStat label="Sales" value={formatUSD(418000)} />
          <HostStat label="Orders" value="9" />
          <HostStat label="Deal ends" value={dealLeft} accent last />
        </View>

        <View style={{ paddingTop: 12, paddingHorizontal: 16 }}>
          <Label color={color.sub} accessibilityRole="header">
            Pin a piece for viewers
          </Label>
          <Text size={11} color={color.sub} style={{ marginTop: 4 }}>
            Viewers see “Paid partnership” on gifted or paid pieces and “Earns commission” on tagged ones.
          </Text>
          {LIVE_PIECES.slice(0, 3).map((p) => (
            <PinPieceRow
              key={p.id}
              name={p.name}
              tone={p.tone}
              meta={`${formatUSD(Math.round(p.priceCents * (dealOn ? 1 - HOST_DEAL_RATE : 1)))} live · ${p.stock} left`}
              pinned={pin === p.id}
              onPin={() => setPin(p.id)}
            />
          ))}
        </View>

        <View style={{ paddingVertical: 14, paddingHorizontal: 16 }}>
          <Label color={color.sub} accessibilityRole="header">
            Chat · tap to answer, hide or block
          </Label>
          {HOST_CHAT.map((m) => (
            <ChatModRow
              key={m.who}
              who={m.who}
              text={m.text}
              hidden={hidden.includes(m.who)}
              answered={answered.includes(m.who)}
              onAnswer={() => setAnswered(answered.concat(m.who))}
              onHide={() => setHidden(hidden.concat(m.who))}
            />
          ))}
        </View>
      </ScrollView>

      <BottomBar style={{ flexDirection: 'row', paddingTop: 14, paddingHorizontal: 16 }}>
        <Button
          title={dealOn ? 'End deal early' : `Start ${pct(HOST_DEAL_RATE)} deal`}
          variant="outline"
          fullWidth={false}
          style={{ flex: 1 }}
          onPress={() => setDealEndsAt(dealOn ? null : secs + HOST_DEAL_SECONDS)}
        />
        <Button title="End live" variant="oxblood" fullWidth={false} haptic="medium" style={{ flex: 1 }} onPress={() => router.replace('/LiveSummary')} />
      </BottomBar>
    </Screen>
  );
}
