import React, { useState } from 'react';
import { View } from 'react-native';
import { Screen, ScreenScroll, Header, ScreenTitle, Button, Field, Press } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { NoticeCard, SectionHead } from '@/components/onboarding';

/**
 * Account blocked · Appeal (design/ConsentAppeal.dc.html).
 * Consent couldn't be confirmed: a parent uploads their ID and proof of guardianship, adds a note,
 * sends the appeal, then gets a case number and a way to contact support.
 */
type DocKey = 'id' | 'rel';
const DOCS: { key: DocKey; label: string; sub: string }[] = [
  { key: 'id', label: 'Parent’s government ID', sub: 'Driver’s license, passport or state ID' },
  { key: 'rel', label: 'Proof you’re the parent or guardian', sub: 'Birth certificate, adoption or guardianship papers, or a court order' },
];
const GREEN = '#2E6B3A';

export default function ConsentAppealScreen() {
  const [docs, setDocs] = useState<Record<DocKey, boolean>>({ id: false, rel: false });
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const ready = docs.id && docs.rel;

  return (
    <Screen>
      <ScreenScroll form>
        <Rise>
          <Header center="wordmarkText" backHref="/Welcome" backLabel="Back to start" />
          <ScreenTitle title="Account blocked" right={<Label color={color.oxblood}>Appeal</Label>} />
          <View style={{ marginTop: 16, marginHorizontal: 16, paddingVertical: 14, paddingHorizontal: 16, borderLeftWidth: 3, borderLeftColor: color.oxblood, backgroundColor: '#F7F1F0' }}>
            <Text size={14} lineHeight={1.5} color={color.body}>
              We couldn’t confirm a parent or guardian’s consent for this account, so it’s blocked. You can’t sign in, post, message or shop until an appeal is approved.
            </Text>
          </View>
          {!sent ? (
            <View>
              <Text size={14} lineHeight={1.5} color={color.body} style={{ marginTop: 14, marginHorizontal: 16 }}>
                A parent or legal guardian needs to send these. We review appeals within 5 business days.
              </Text>
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <SectionHead>Documents</SectionHead>
                {DOCS.map((d) => {
                  const on = docs[d.key];
                  return (
                    <Press
                      key={d.key}
                      accessibilityLabel={`${d.label}. ${d.sub}. ${on ? 'Added' : 'Upload'}`}
                      accessibilityState={{ checked: on }}
                      pressScale={1}
                      onPress={() => setDocs((m) => ({ ...m, [d.key]: !m[d.key] }))}
                      style={{ minHeight: 64, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: color.line, paddingVertical: 8 }}
                    >
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text size={15}>{d.label}</Text>
                        <Text size={12} color={color.sub}>
                          {d.sub}
                        </Text>
                      </View>
                      <Label letterSpacing={1.2} color={on ? GREEN : color.oxblood}>
                        {on ? 'Added ✓' : 'Upload'}
                      </Label>
                    </Press>
                  );
                })}
              </View>
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <Field label="Anything we should know (optional)" value={note} onChangeText={setNote} placeholder="e.g. I’m her legal guardian since 2021" />
              </View>
              <View style={{ paddingTop: 20, paddingHorizontal: 16 }}>
                <Button title="Send appeal" onPress={() => ready && setSent(true)} disabled={!ready} accessibilityState={{ disabled: !ready }} style={{ height: 54, borderRadius: 27 }} />
              </View>
              <Text size={12} lineHeight={1.5} color={color.sub} style={{ marginTop: 12, marginHorizontal: 16 }}>
                Documents are used only for this appeal and deleted 30 days after we decide, unless the law requires us to keep them longer. If no appeal arrives within 30 days, or it’s denied, the account is closed and its data deleted.
              </Text>
            </View>
          ) : (
            <View>
              <NoticeCard style={{ marginTop: 20, marginHorizontal: 16 }} label="Appeal received · case PC-A-20418" body="Our team will review the documents and email you and your parent within 5 business days. The account stays blocked until then." />
              <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
                <Button title="Contact support" variant="outline" href="/Help" style={{ height: 54, borderRadius: 27 }} />
              </View>
            </View>
          )}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
