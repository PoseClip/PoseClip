import React, { useState } from 'react';
import { Share, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { SheetScreen, Press, Switch } from '@/ui';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { Glyph, GLYPH, IconRow, useSheetNav } from '@/components/social';

/**
 * Feed · Look options, the ••• sheet over a look (design/LookOptions.dc.html).
 * Three quick tiles (Copy link, Share, Save) and rows that differ for your own
 * look. The design's prototype toggle "Someone else's / Your look" is the
 * `mine` param: /LookOptions?mine=1.
 */
const LOOK_URL = 'https://poseclip.com/look/01';

export default function LookOptionsScreen() {
  const { mine: mineParam } = useLocalSearchParams<{ mine?: string }>();
  const mine = mineParam === '1' || mineParam === 'true';
  const nav = useSheetNav({ under: '/Look' });
  const [toast, setToast] = useState('');
  const [commentsOff, setCommentsOff] = useState(false);
  const [heatHidden, setHeatHidden] = useState(false);

  const quick: { label: string; icon: string; act: () => void }[] = [
    {
      label: 'Copy link',
      icon: GLYPH.link,
      act: () => {
        void Clipboard.setStringAsync(LOOK_URL);
        setToast('Link copied');
      },
    },
    {
      label: 'Share',
      icon: GLYPH.share,
      act: () => {
        setToast('Share sheet opens');
        void Share.share({ url: LOOK_URL, message: LOOK_URL }).catch(() => undefined);
      },
    },
    { label: mine ? 'Add to book' : 'Save', icon: GLYPH.save, act: () => setToast('Saved to your lookbook') },
  ];

  return (
    <SheetScreen title="Look options" maxHeight={0.9}>
      <View style={{ flexDirection: 'row', gap: 8, paddingTop: 6, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: color.line }}>
        {quick.map((q) => (
          <Press key={q.label} accessibilityLabel={q.label} onPress={q.act} style={{ flex: 1, height: 64, borderWidth: 1, borderColor: color.line, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <Glyph d={q.icon} size={20} />
            <Text size={11}>{q.label}</Text>
          </Press>
        ))}
      </View>
      {mine ? (
        <View accessibilityRole="list">
          <IconRow label="Edit tags" icon={GLYPH.tag} note="5 pieces" onPress={() => nav.toScreen('/Tag')} />
          <IconRow label="Edit caption" icon={GLYPH.edit} onPress={() => nav.toScreen('/Tag')} />
          <IconRow label="Turn off comments" icon={GLYPH.comment} right={<Switch size="s" value={commentsOff} onValueChange={setCommentsOff} accessibilityLabel="Turn off comments" />} />
          <IconRow label="Hide heat count" icon={GLYPH.heat} right={<Switch size="s" value={heatHidden} onValueChange={setHeatHidden} accessibilityLabel="Hide heat count" />} />
          <IconRow label="Archive" icon={GLYPH.archive} note="Only you see it" onPress={() => nav.toScreen('/Profile')} />
          <IconRow label="Delete look" icon={GLYPH.trash} destructive onPress={() => nav.toScreen('/Profile')} last />
        </View>
      ) : (
        <View accessibilityRole="list">
          <IconRow label="Not interested" icon={GLYPH.eyeOff} note="Fewer like this" onPress={() => nav.toRoot('/Main')} />
          <IconRow label="Mute @kofi.m" icon={GLYPH.mute} onPress={() => nav.toScreen('/BlockedAccounts')} />
          <IconRow label="Report look" icon={GLYPH.flag} destructive onPress={() => nav.toSheet('/Report')} />
          <IconRow label="Block @kofi.m" icon={GLYPH.block} destructive onPress={() => nav.toSheet('/Block')} last />
        </View>
      )}
      {toast ? (
        <Text size={13} align="center" accessibilityLiveRegion="polite" style={{ marginTop: 12 }}>
          {toast}
        </Text>
      ) : null}
      <View style={{ height: 8 }} />
    </SheetScreen>
  );
}
