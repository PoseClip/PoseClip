import React from 'react';
import { ScrollView } from 'react-native';
import { Chip } from '@/ui';

/**
 * The horizontal strip of one-tap replies above the composer (design/Chat "Quick replies").
 * Sized to its chips (no flex grow) so the message list above takes the free height.
 */
export function QuickReplies({ replies, onPick }: { replies: string[]; onPick: (text: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" accessibilityLabel="Quick replies" style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ gap: 6, paddingVertical: 6, paddingHorizontal: 14 }}>
      {replies.map((q) => (
        <Chip key={q} role="button" label={q} accessibilityLabel={`Send “${q}”`} onPress={() => onPick(q)} />
      ))}
    </ScrollView>
  );
}
