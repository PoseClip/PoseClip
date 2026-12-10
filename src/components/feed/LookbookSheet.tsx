import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from 'react-native';
import { Sheet, SheetTitle, Press, Switch, Button, Toast } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { lookbookActions, useLookbooks } from '@/state/lookbooks';

/** Stable empty selection so the store selector returns the same snapshot until something is saved. */
const NONE: string[] = [];

export interface LookbookSheetProps {
  visible: boolean;
  onClose: () => void;
  /** The look being saved; selections are kept per look in the lookbook store. */
  lookId: string;
  /** Called on Done/Close with the toast copy: "Saved to Wishlist", "Saved to 2 lookbooks", or "" when nothing was picked. */
  onDone: (toast: string) => void;
}

/**
 * "Save to lookbook" bottom sheet (design/Main.dc.html): tick any lookbooks,
 * add a new one with a name and "Only I can see it", then Done (Close when nothing is ticked).
 */
export function LookbookSheet({ visible, onClose, lookId, onDone }: LookbookSheetProps) {
  const books = useLookbooks((s) => s.books);
  const sel = useLookbooks((s) => s.saved[lookId] ?? NONE);
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState('');
  const [priv, setPriv] = useState(false);

  const create = () => {
    const nm = name.trim();
    if (!nm) return;
    const book = lookbookActions.create(nm, priv);
    lookbookActions.toggle(lookId, book.id);
    setNaming(false);
    setName('');
    setPriv(false);
  };
  const done = () => {
    setNaming(false);
    const picked = books.filter((b) => sel.includes(b.id));
    onDone(picked.length === 0 ? '' : picked.length === 1 ? `Saved to ${picked[0].name}` : `Saved to ${picked.length} lookbooks`);
  };

  return (
    <Sheet inline visible={visible} onClose={onClose} title="Save to lookbook">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <SheetTitle title="Save to lookbook" meta={`${books.length} lookbooks`} />
        <ScrollView style={{ flexGrow: 0, marginTop: 8 }} accessibilityLabel="Lookbooks" keyboardShouldPersistTaps="handled">
          {books.map((b) => {
            const on = sel.includes(b.id);
            const n = b.count + (on ? 1 : 0);
            return (
              <Press
                key={b.id}
                accessibilityRole="checkbox"
                accessibilityLabel={b.name}
                accessibilityState={{ checked: on }}
                pressScale={1}
                onPress={() => lookbookActions.toggle(lookId, b.id)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, borderBottomWidth: 1, borderBottomColor: color.line }}
              >
                <View accessible={false} style={{ width: 40, height: 48, borderRadius: 6, backgroundColor: b.tone }} />
                <View style={{ flex: 1 }}>
                  <Text size={15}>{b.name}</Text>
                  <Text size={12} color={color.sub}>
                    {n} {n === 1 ? 'look' : 'looks'}
                    {b.privateOnly ? ' · only you' : ''}
                  </Text>
                </View>
                <View style={{ width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : 'transparent', borderWidth: on ? 0 : 1.5, borderColor: color.muted }}>
                  {on ? (
                    <Text size={13} color={color.paper}>
                      ✓
                    </Text>
                  ) : null}
                </View>
              </Press>
            );
          })}
        </ScrollView>
        {!naming ? (
          <Press pressScale={1} onPress={() => setNaming(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56 }}>
            <View accessible={false} style={{ width: 40, height: 40, borderRadius: 6, borderWidth: 1, borderStyle: 'dashed', borderColor: color.muted, alignItems: 'center', justifyContent: 'center' }}>
              <Text size={20}>+</Text>
            </View>
            <Text size={15}>New lookbook</Text>
          </Press>
        ) : (
          <>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-end', paddingVertical: 10 }}>
              <View style={{ flex: 1, gap: 4 }}>
                <Label letterSpacing={1.5} color={color.sub}>
                  Name
                </Label>
                <TextInput
                  accessibilityLabel="Name"
                  value={name}
                  onChangeText={setName}
                  placeholder="e.g. Spring wedding"
                  placeholderTextColor={color.placeholder}
                  selectionColor={color.oxblood}
                  maxLength={40}
                  autoFocus
                  returnKeyType="done"
                  onSubmitEditing={create}
                  style={{ height: 40, padding: 0, borderBottomWidth: 1, borderBottomColor: color.ink, fontFamily: font.regular, fontSize: 16, color: color.ink }}
                />
              </View>
              <Button title="Create" variant="outline" size="s" fullWidth={false} onPress={create} disabled={!name.trim()} style={{ paddingHorizontal: 16 }} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 40 }}>
              <Text size={14}>Only I can see it</Text>
              <Switch size="s" value={priv} onValueChange={setPriv} accessibilityLabel="Only I can see it" />
            </View>
          </>
        )}
        <Button title={sel.length ? 'Done' : 'Close'} onPress={done} style={{ marginTop: 14 }} />
      </KeyboardAvoidingView>
    </Sheet>
  );
}

/** The "Saved to … · Change" toast, 40 pt above the tab bar (design: bottom 124). */
export function LookbookToast({ message, onChange, bottom }: { message: string; onChange: () => void; bottom: number }) {
  return <Toast message={message} actionLabel="Change" onAction={onChange} bottom={bottom} />;
}
