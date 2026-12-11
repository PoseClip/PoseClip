import React, { useEffect, useState } from 'react';
import { ScrollView, TextInput, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import Svg, { Path } from 'react-native-svg';
import { Screen, Press, Icon, Avatar, Sheet } from '@/ui';
import { Rise, Hero } from '@/motion';
import { Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { formatUSD } from '@/lib/rules/fees';
import { bagActions, useBag } from '@/state';
import { FigureFill } from '@/components/feed';
import { LiveBadge, LivePill, SponsorLabel, LiveChat, ChatMessage, PinnedPieceRow, LivePieceRow, LiveShareSheet, GradientFill, LIVE_HOST, LIVE_PIECES, LIVE_CHAT, LIVE_CHAT_LATER, livePriceCents } from '@/components/runway';

/**
 * Live · watch and shop (design/LiveNow.dc.html).
 * Maison Verre's paid-partnership live with @lena.fits: host header with Follow,
 * LIVE badge, viewer count that ticks up, the chat (scripted messages keep
 * arriving; yours append as "you"), heart/shop/share/report rail, the pinned
 * piece with its live deal countdown and Buy, and the "In this live" sheet.
 * Buy/Add put the piece in the bag (bagActions.add); the Send button becomes
 * "Checkout · n" once something is in the bag. No search params.
 */
const DEAL_SECONDS = 522;
const LATER_EVERY_MS = 4000;
const pieceKey = (id: string) => `live/${LIVE_HOST.sellerId}/${id}`;

export default function LiveNowScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  // The title is max-width 70% of the screen (not of the padded column), as in the design.
  const { width } = useWindowDimensions();
  const bottom = Math.max(insets.bottom, 34);
  const bagItems = useBag((s) => s.items);
  const inBag = (id: string) => bagItems.some((i) => i.pieceId === pieceKey(id));
  const liveInBag = LIVE_PIECES.filter((p) => inBag(p.id)).length;

  const [following, setFollowing] = useState(false);
  const [heart, setHeart] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [chat, setChat] = useState<ChatMessage[]>(LIVE_CHAT);
  const [later, setLater] = useState(0);
  const [t, setT] = useState(DEAL_SECONDS);
  const [viewers, setViewers] = useState(1284);

  useEffect(() => {
    const tick = setInterval(() => {
      setT((v) => Math.max(0, v - 1));
      setViewers((v) => v + (Math.random() < 0.5 ? 1 : 0));
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    if (later >= LIVE_CHAT_LATER.length) return;
    const id = setTimeout(() => {
      setChat((c) => c.concat(LIVE_CHAT_LATER[later]));
      setLater((n) => n + 1);
    }, LATER_EVERY_MS);
    return () => clearTimeout(id);
  }, [later]);

  const add = (id: string) => {
    const i = LIVE_PIECES.findIndex((p) => p.id === id);
    const p = LIVE_PIECES[i];
    if (!p || inBag(id)) return;
    bagActions.add({ pieceId: pieceKey(id), brand: LIVE_HOST.name, name: p.name, priceCents: livePriceCents(p, i), size: 'S', attributedCreator: LIVE_HOST.model, sellerId: LIVE_HOST.sellerId });
  };
  const send = () => {
    const d = draft.trim();
    if (!d) return;
    setChat((c) => c.concat({ id: `you-${Date.now()}`, who: 'you', text: d }));
    setDraft('');
  };
  const close = () => (router.canGoBack() ? router.back() : router.navigate('/Main'));

  const pin = LIVE_PIECES[0];
  const pinInBag = inBag(pin.id);
  const dealLeft = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;

  return (
    <Screen dark background="#1C1B19">
      {/* Stream placeholder: lit stage, two figures, vignette. */}
      <GradientFill stops={[{ offset: 0, color: '#3B3833' }, { offset: 1, color: '#1C1B19' }]} />
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '26%', backgroundColor: color.darkStage }} />
      <Hero style={{ position: 'absolute', left: 0, right: 0, bottom: '17%', height: '66%', alignItems: 'center' }}>
        <FigureFill angle="Front" jacket="#E4DDCD" shirt="#F6F4EE" trouser="#E4DDCD" skin="#5A3B2B" />
      </Hero>
      <View pointerEvents="none" style={{ position: 'absolute', left: '6%', bottom: '20%', height: '40%', opacity: 0.9 }}>
        <FigureFill angle="Front" jacket="#1A1A1A" shirt="#1A1A1A" trouser="#1A1A1A" skin="#5A3B2B" />
      </View>
      <GradientFill
        stops={[
          { offset: 0, color: '#000000', opacity: 0.45 },
          { offset: 0.22, color: '#000000', opacity: 0 },
          { offset: 0.52, color: '#000000', opacity: 0 },
          { offset: 1, color: '#000000', opacity: 0.72 },
        ]}
      />

      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <View style={{ paddingTop: insets.top, paddingHorizontal: 14, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Press accessibilityLabel="Close live" onPress={close} style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" size={18} color={color.paper} strokeWidth={1.8} />
          </Press>
          <Press accessibilityRole="link" accessibilityLabel={`${LIVE_HOST.name}, with ${LIVE_HOST.model}`} pressScale={1} onPress={() => router.push('/Designer')} style={{ flex: 1, minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Avatar initials={LIVE_HOST.initials} size={34} />
            <View style={{ flex: 1 }}>
              <Text size={14} weight={500} color={color.paper}>
                {LIVE_HOST.name}
              </Text>
              <Text size={11} color={color.paper} style={{ opacity: 0.85 }}>
                with {LIVE_HOST.model}
              </Text>
            </View>
          </Press>
          <Press
            accessibilityLabel={`${following ? 'Unfollow' : 'Follow'} ${LIVE_HOST.name}`}
            accessibilityState={{ selected: following }}
            onPress={() => setFollowing((v) => !v)}
            style={{ height: 32, paddingHorizontal: 14, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: following ? 1 : 0, borderColor: 'rgba(255,255,255,.6)', backgroundColor: following ? 'transparent' : color.paper }}
          >
            <Label letterSpacing={1.2} color={following ? color.paper : color.ink}>
              {following ? 'Following' : 'Follow'}
            </Label>
          </Press>
        </View>

        <Rise style={{ paddingHorizontal: 14, gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <LiveBadge />
            <LivePill>{`${viewers.toLocaleString('en-US')} watching`}</LivePill>
            <SponsorLabel variant="paid" label="Paid partnership" />
          </View>
          <Text size={15} lineHeight={1.3} color={color.paper} accessibilityRole="header" style={{ maxWidth: width * 0.7, textShadowColor: 'rgba(0,0,0,.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 }}>
            Winter tailoring, part 2: try-on and Q&A
          </Text>
        </Rise>

        <View style={{ flex: 1 }} />

        <View style={{ flexDirection: 'row', alignItems: 'flex-end', paddingLeft: 14, paddingRight: 12 }}>
          <LiveChat messages={chat} style={{ flex: 1, marginRight: 12 }} />
          <View style={{ alignItems: 'center', gap: 12 }}>
            <RailButton accessibilityLabel="Send a heart" selected={heart} onPress={() => setHeart((v) => !v)} count="9.4k">
              <Icon name="heart" size={22} color={heart ? color.oxblood : color.paper} fill={heart ? color.oxblood : 'none'} strokeWidth={1.6} />
            </RailButton>
            <RailButton accessibilityLabel="Shop this live" onPress={() => setShopOpen(true)} count={String(LIVE_PIECES.length)}>
              <Svg width={20} height={20} viewBox="0 0 24 24" aria-hidden>
                <Path d="M6 8h12l-1 12H7z M9 8a3 3 0 016 0" fill="none" stroke={color.paper} strokeWidth={1.6} />
              </Svg>
            </RailButton>
            <RailButton accessibilityLabel="Share this live" onPress={() => setShareOpen(true)}>
              <Svg width={19} height={19} viewBox="0 0 24 24" aria-hidden>
                <Path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7" fill="none" stroke={color.paper} strokeWidth={1.6} />
              </Svg>
            </RailButton>
            <RailButton accessibilityLabel="Report this live" role="link" onPress={() => router.push('/Report')}>
              <Svg width={18} height={18} viewBox="0 0 24 24" aria-hidden>
                <Path d="M5 21V4h11l-2 4 2 4H5" fill="none" stroke={color.paper} strokeWidth={1.6} />
              </Svg>
            </RailButton>
          </View>
        </View>

        <PinnedPieceRow
          style={{ marginHorizontal: 12, marginTop: 50 }}
          tone={pin.tone}
          name={pin.name}
          deal={formatUSD(livePriceCents(pin, 0))}
          was={formatUSD(pin.priceCents)}
          stock={pin.stock - (pinInBag ? 1 : 0)}
          endsIn={dealLeft}
          inBag={pinInBag}
          onBuy={() => add(pin.id)}
        />

        <View style={{ flexDirection: 'row', gap: 8, marginHorizontal: 12, marginTop: 16, marginBottom: bottom }}>
          <TextInput
            accessibilityLabel="Chat message"
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={send}
            returnKeyType="send"
            placeholder={`Ask ${LIVE_HOST.name} something`}
            placeholderTextColor="rgba(255,255,255,.7)"
            selectionColor={color.ember}
            style={{ flex: 1, height: 44, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(255,255,255,.4)', backgroundColor: 'rgba(0,0,0,.35)', color: color.paper, paddingHorizontal: 16, fontFamily: font.regular, fontSize: 14 }}
          />
          {liveInBag > 0 ? (
            <Press accessibilityRole="link" accessibilityLabel={`Checkout, ${liveInBag} in bag`} onPress={() => router.push('/Checkout')} style={{ height: 44, paddingHorizontal: 16, borderRadius: 22, backgroundColor: color.paper, justifyContent: 'center' }}>
              <Label letterSpacing={1.2}>Checkout · {liveInBag}</Label>
            </Press>
          ) : (
            <Press accessibilityLabel="Send" onPress={send} style={{ height: 44, paddingHorizontal: 16, borderRadius: 22, backgroundColor: color.paper, justifyContent: 'center' }}>
              <Label letterSpacing={1.2}>Send</Label>
            </Press>
          )}
        </View>
      </KeyboardAvoidingView>

      <Sheet inline visible={shopOpen} onClose={() => setShopOpen(false)} title="Pieces in this live" maxHeight={0.7} style={{ borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingTop: 12, paddingBottom: Math.max(insets.bottom, 26) }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Text size={20} weight={300} accessibilityRole="header">
            In this live
          </Text>
          <Text size={12} color={color.sub}>
            Live prices end with the live
          </Text>
        </View>
        <ScrollView style={{ flexGrow: 0 }}>
          {LIVE_PIECES.map((p, i) => (
            <LivePieceRow key={p.id} tone={p.tone} name={p.name} tag={i === 0 ? 'PINNED' : undefined} price={formatUSD(livePriceCents(p, i))} was={i < 3 ? formatUSD(p.priceCents) : undefined} added={inBag(p.id)} onAdd={() => add(p.id)} />
          ))}
        </ScrollView>
      </Sheet>
      <LiveShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} />
    </Screen>
  );
}

/** A 44 pt round translucent rail button with an optional count under it. */
function RailButton({ accessibilityLabel, selected, role = 'button', onPress, count, children }: { accessibilityLabel: string; selected?: boolean; role?: 'button' | 'link'; onPress: () => void; count?: string; children: React.ReactNode }) {
  return (
    <View style={{ alignItems: 'center', gap: 2 }}>
      <Press accessibilityRole={role} accessibilityLabel={accessibilityLabel} accessibilityState={selected === undefined ? undefined : { selected }} haptic={selected === undefined ? undefined : 'light'} onPress={onPress} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,.4)', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </Press>
      {count ? (
        <Text size={11} color={color.paper}>
          {count}
        </Text>
      ) : null}
    </View>
  );
}

