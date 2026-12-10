import React, { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';
import { Button, Icon, Press, Sheet, SheetTitle, Switch } from '@/ui';
import { Label, Text } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { lookbookActions, useLookbooks } from '@/state/lookbooks';

export interface LookbookSheetProps {
  visible: boolean;
  onClose: () => void;
  /** The look or piece being saved; selection is kept per item in the lookbooks store. */
  itemId: string;
  /** Called on Done with the toast copy ("Saved to Wishlist", "Saved to 2 lookbooks") or '' when nothing is picked. */
  onDone?: (toast: string) => void;
}

/**
 * "Save to lookbook": tick any number of lookbooks, make a new one (optionally
 * "Only I can see it"), Done. Mirrors the design's lbVals() behaviour.
 */
export function LookbookSheet({ visible, onClose, itemId, onDone }: LookbookSheetProps) {
  const { books, saved } = useLookbooks();
  const sel = saved[itemId] ?? [];
  const [naming, setNaming] = useState(false);
  const [name, setName] = useState('');
  const [priv, setPriv] = useState(false);

  const create = () => {
    const nm = name.trim();
    if (!nm) return;
    const book = lookbookActions.create(nm, priv);
    lookbookActions.toggle(itemId, book.id);
    setNaming(false);
    setName('');
    setPriv(false);
  };
  const done = () => {
    setNaming(false);
    const picked = books.filter((b) => sel.includes(b.id));
    onDone?.(picked.length === 0 ? '' : picked.length === 1 ? `Saved to ${picked[0].name}` : `Saved to ${picked.length} lookbooks`);
    onClose();
  };

  return (
    <Sheet visible={visible} onClose={onClose} title="Save to lookbook">
      <SheetTitle title="Save to lookbook" meta={`${books.length} lookbooks`} />
      <ScrollView accessibilityRole="list" accessibilityLabel="Lookbooks" style={{ marginTop: 8, flexGrow: 0 }} keyboardShouldPersistTaps="handled">
        {books.map((b) => {
          const on = sel.includes(b.id);
          const n = b.count + (on ? 1 : 0);
          return (
            <Press key={b.id} accessibilityRole="checkbox" accessibilityLabel={b.name} accessibilityState={{ checked: on }} pressScale={1} onPress={() => lookbookActions.toggle(itemId, b.id)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 60, borderBottomWidth: 1, borderBottomColor: color.line }}>
              <View accessible={false} style={{ width: 40, height: 48, borderRadius: 6, backgroundColor: b.tone }} />
              <View style={{ flex: 1 }}>
                <Text size={15}>{b.name}</Text>
                <Text size={12} color={color.sub}>
                  {n} {n === 1 ? 'look' : 'looks'}
                  {b.privateOnly ? ' · only you' : ''}
                </Text>
              </View>
              <View style={{ width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? color.ink : 'transparent', borderWidth: on ? 0 : 1.5, borderColor: color.muted }}>
                {on ? <Icon name="check" size={13} color={color.paper} strokeWidth={2.4} /> : null}
              </View>
            </Press>
          );
        })}
      </ScrollView>
      {!naming ? (
        <Press accessibilityLabel="New lookbook" pressScale={1} onPress={() => setNaming(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56 }}>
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
                maxLength={40}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={create}
                selectionColor={color.oxblood}
                style={{ height: 40, borderBottomWidth: 1, borderBottomColor: color.ink, fontSize: 16, fontFamily: font.regular, color: color.ink, padding: 0 }}
              />
            </View>
            <Press accessibilityLabel="Create" onPress={create} style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1, borderColor: color.ink, alignItems: 'center', justifyContent: 'center' }}>
              <Label letterSpacing={1.2}>Create</Label>
            </Press>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 40 }}>
            <Text size={14}>Only I can see it</Text>
            <Switch value={priv} onValueChange={setPriv} accessibilityLabel="Only I can see it" size="s" />
          </View>
        </>
      )}
      <Button title={sel.length ? 'Done' : 'Close'} onPress={done} style={{ marginTop: 14 }} />
    </Sheet>
  );
}
