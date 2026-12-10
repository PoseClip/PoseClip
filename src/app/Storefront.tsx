import React, { useCallback, useRef, useState } from 'react';
import { GestureResponderEvent, Pressable, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Icon, Press, Screen } from '@/ui';
import { Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { ShareSheet } from '@/components/shop';
import {
  BackCoverPage,
  ComingSoonPage,
  FeaturePage,
  MakerPage,
  PieceGrid,
  ReleasesPage,
  RotationPage,
  SlideProgress,
  STOREFRONT_PAGES,
  StorefrontBar,
  StorefrontHero,
  usePageMetrics,
  WornPage,
} from '@/components/storefront';

/**
 * Seller storefront · magazine slideshow (design/Storefront.dc.html).
 * Nine full-screen pages (Cover, The piece, Worn in, The maker, Collection, Heavy rotation,
 * New releases, Coming soon, Back cover) play like a story: each fills its progress segment
 * over `seconds`, then turns. Tap the left quarter for the previous page and the right third
 * for the next; pieces and looks on a page open /Product and /Main. Pause/play, Share
 * ("Share storefront"; "Send in a POSECLIP message" → /NewMessage), Close → back (falls back
 * to /Designer). The floating bar's CTA changes per page: /Product, /Bag, /Chat, /Notifications.
 * Coming soon: Notify me at launch toggles; Back cover: Follow toggles, Message the maker → /Chat,
 * Read again restarts. VoiceOver: the page label is adjustable (swipe up/down to turn pages).
 *
 * Routes reached through the storefront components: '/Product', '/Bag', '/Chat', '/Notifications', '/Main'.
 *
 * Search params: `seconds` 3–8 (default 5), seconds per page.
 */
export default function StorefrontScreen() {
  const params = useLocalSearchParams<{ seconds?: string }>();
  const seconds = Math.min(8, Math.max(3, Number.parseInt(params.seconds ?? '', 10) || 5));
  const router = useRouter();
  const { top, insets, width, height } = usePageMetrics();

  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [restartKey, setRestartKey] = useState(0);
  const [notify, setNotify] = useState(false);
  const [follow, setFollow] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const elapsed = useRef(0);

  const last = STOREFRONT_PAGES.length - 1;
  const page = STOREFRONT_PAGES[i];
  const ink = page.dark ? color.paper : color.ink;

  const go = useCallback(
    (n: number) => {
      setI(Math.max(0, Math.min(last, n)));
      setPlaying(true);
      setRestartKey((k) => k + 1);
    },
    [last],
  );
  const onDone = useCallback(() => {
    if (i < last) go(i + 1);
    else setPlaying(false);
  }, [go, i, last]);

  // The design's tap zones: left 26% = previous, right 34% = next, between the header and the bar.
  const onTap = (e: GestureResponderEvent) => {
    if (i === last) return;
    const { pageX, pageY } = e.nativeEvent;
    if (pageY < top || pageY > height - (insets.bottom + 86)) return;
    if (pageX < width * 0.26) go(i - 1);
    else if (pageX > width * 0.66) go(i + 1);
  };

  const close = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/Designer');
  };

  const pageLabel = `${String(i + 1).padStart(2, '0')} / ${String(STOREFRONT_PAGES.length).padStart(2, '0')} · ${page.label}`;

  return (
    <Screen dark={!!page.dark} background={page.dark ? color.darkSurface : color.paper}>
      <Pressable accessible={false} onPress={onTap} style={{ flex: 1 }} key={i}>
        {i === 0 ? <StorefrontHero /> : null}
        {i === 1 ? <FeaturePage /> : null}
        {i === 2 ? <WornPage /> : null}
        {i === 3 ? <MakerPage /> : null}
        {i === 4 ? <PieceGrid /> : null}
        {i === 5 ? <RotationPage /> : null}
        {i === 6 ? <ReleasesPage /> : null}
        {i === 7 ? <ComingSoonPage notify={notify} onToggleNotify={() => setNotify((v) => !v)} elapsed={elapsed} /> : null}
        {i === 8 ? <BackCoverPage follow={follow} onToggleFollow={() => setFollow((v) => !v)} onRestart={() => go(0)} /> : null}
      </Pressable>

      <View style={{ position: 'absolute', top: Math.max(insets.top - 5, 8), left: 0, right: 0, paddingHorizontal: 12, gap: 6 }}>
        <SlideProgress count={STOREFRONT_PAGES.length} index={i} playing={playing} seconds={seconds} restartKey={restartKey} onDone={onDone} dark={page.dark} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Press accessibilityLabel="Share" onPress={() => setShareOpen(true)} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="share" size={18} color={ink} strokeWidth={1.6} />
          </Press>
          <Press accessibilityLabel="Close storefront" onPress={close} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="close" size={18} color={ink} strokeWidth={1.6} />
          </Press>
          <View
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={pageLabel}
            accessibilityHint="Swipe up or down to turn the page"
            accessibilityActions={[{ name: 'increment', label: 'Next page' }, { name: 'decrement', label: 'Previous page' }]}
            onAccessibilityAction={(e) => go(e.nativeEvent.actionName === 'increment' ? i + 1 : i - 1)}
          >
            <Label letterSpacing={1.5} color={ink} accessibilityLiveRegion="polite">
              {pageLabel}
            </Label>
          </View>
          <Press accessibilityLabel={playing ? 'Pause slideshow' : 'Play slideshow'} onPress={() => setPlaying((p) => !p)} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={playing ? 'pause' : 'play'} size={14} color={ink} fill={ink} />
          </Press>
        </View>
      </View>

      <StorefrontBar kicker={page.kicker} title={page.title} cta={page.cta} href={page.href} />
      <ShareSheet visible={shareOpen} onClose={() => setShareOpen(false)} title="Share storefront" url="https://poseclip.com/s/lune-atelier" messageHref="/NewMessage" />
    </Screen>
  );
}
