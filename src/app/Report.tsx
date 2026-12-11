import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SheetScreen, Press } from '@/ui';
import { Text, Display, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { TAKE_IT_DOWN_HOURS } from '@/lib/rules';
import { DonePanel, ReasonRow, useSheetNav } from '@/components/social';

/**
 * Report this look (design/Report.dc.html). Pick one reason; an intimate-image
 * report also offers the Take It Down request (removal within 48 hours).
 * After submitting: thanks, Block @kofi.m or Done.
 */
const REASONS = ['Intimate image of me shared without consent', 'Nudity or sexual content', 'Harassment or bullying', 'Hate speech or symbols', 'Fake or counterfeit piece', 'Scam or fraud', 'Uses my photo or design without permission', 'Illegal where I live', 'Something else'];

export default function ReportScreen() {
  const nav = useSheetNav({ under: '/Look' });
  const [pick, setPick] = useState(-1);
  const [done, setDone] = useState(false);
  const canSubmit = pick >= 0;

  return (
    <SheetScreen title="Report this look" maxHeight={0.92}>
      {!done ? (
        <ScrollView style={{ flexGrow: 0, flexShrink: 1 }} contentContainerStyle={{ paddingHorizontal: 4, gap: 10 }} showsVerticalScrollIndicator={false} bounces={false}>
          <Display size={26} accessibilityRole="header">
            Report this look
          </Display>
          <Text size={13} color={color.body}>
            @kofi.m won’t know who reported it. What’s wrong?
          </Text>
          <View accessibilityRole="radiogroup" accessibilityLabel="Reason" style={{ borderTopWidth: 1, borderTopColor: color.ink }}>
            {REASONS.map((label, i) => (
              <ReasonRow key={label} label={label} selected={pick === i} onPress={() => setPick(i)} />
            ))}
          </View>
          {pick === 0 ? (
            <Press accessibilityRole="link" pressScale={0.98} onPress={() => nav.toScreen('/TakeItDown')} style={{ paddingVertical: 12, paddingHorizontal: 14, borderRadius: 12, backgroundColor: '#FBEDE8' }}>
              <Text size={14} lineHeight={1.45} color="#6E1F19">
                Use our Take It Down request so we can remove it and any copies within {TAKE_IT_DOWN_HOURS} hours. ›
              </Text>
            </Press>
          ) : null}
          <Text size={12} lineHeight={1.5} color={color.sub}>
            Illegal where you live? Say which law and why in your report. Anyone, even without an account, can also report at poseclip.com/report. We tell you what we decided and why.
          </Text>
          <Press
            accessibilityLabel="Submit report"
            accessibilityState={{ disabled: !canSubmit }}
            onPress={() => {
              if (canSubmit) setDone(true);
            }}
            style={{ height: 52, borderRadius: 26, marginTop: 4, alignItems: 'center', justifyContent: 'center', backgroundColor: canSubmit ? color.oxblood : '#EDEDEA' }}
          >
            <Label letterSpacing={2} color={canSubmit ? color.paper : color.placeholder}>
              Submit report
            </Label>
          </Press>
          <View style={{ height: 8 }} />
        </ScrollView>
      ) : (
        <View style={{ paddingHorizontal: 4 }}>
          <DonePanel
            title="Thanks for telling us"
            body="We review every report within 24 hours. We’ve hidden this look from your feed. You’ll get an update in Activity."
            secondary={{ title: 'Block @kofi.m', onPress: () => nav.toSheet('/Block'), height: 52 }}
            primary={{ title: 'Done', onPress: () => nav.toRoot('/Main'), height: 54 }}
          />
        </View>
      )}
    </SheetScreen>
  );
}
