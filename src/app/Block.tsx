import React, { useState } from 'react';
import { View } from 'react-native';
import { SheetScreen, Button } from '@/ui';
import { Text, Display } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { CheckRow, DonePanel, Glyph, GLYPH, MonoAvatar, SheetTextLink, useSheetNav } from '@/components/social';

/**
 * Block account sheet (design/Block.dc.html): what blocking @kofi.m does,
 * an "Also report" tick, then a confirmation with Undo / Done.
 */
const EFFECTS: { icon: string; text: string }[] = [
  { icon: GLYPH.eyeOff, text: 'They can’t see your looks, lookbooks or profile' },
  { icon: GLYPH.commentOff, text: 'They can’t message, comment or tag you' },
  { icon: GLYPH.bellOff, text: 'They won’t be told you blocked them' },
];

export default function BlockScreen() {
  const nav = useSheetNav({ under: '/Designer' });
  const [blocked, setBlocked] = useState(false);
  const [report, setReport] = useState(false);

  return (
    <SheetScreen title="Block kofi.m" maxHeight={0.9}>
      <View style={{ paddingHorizontal: 4 }}>
        {!blocked ? (
          <View style={{ gap: 14 }}>
            <MonoAvatar mono="KM" size={56} fontSize={16} bg="#5E3D2B" fg={color.paper} style={{ alignSelf: 'center' }} />
            <Display size={26} align="center" accessibilityRole="header">
              Block kofi.m?
            </Display>
            <View accessibilityRole="list" style={{ borderTopWidth: 1, borderTopColor: color.ink }}>
              {EFFECTS.map((e) => (
                <View key={e.text} style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 6 }}>
                  <Glyph d={e.icon} size={18} />
                  <Text size={14} style={{ flex: 1 }}>
                    {e.text}
                  </Text>
                </View>
              ))}
            </View>
            <CheckRow title="Also report this account" size={14} minHeight={48} checked={report} onChange={setReport} accent={color.oxblood} last />
            <Button title={report ? 'Block and report' : 'Block'} variant="oxblood" onPress={() => setBlocked(true)} />
            <SheetTextLink title="Cancel" onPress={nav.close} />
          </View>
        ) : (
          <DonePanel
            title="kofi.m is blocked"
            body={`${report ? 'Thanks for the report — our team will review it.' : 'They won’t be notified.'} You can unblock anytime from Help › Blocked accounts.`}
            secondary={{ title: 'Undo', onPress: () => setBlocked(false) }}
            primary={{ title: 'Done', onPress: () => nav.toRoot('/Main') }}
          />
        )}
      </View>
    </SheetScreen>
  );
}
