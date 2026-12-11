import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, TextInput, useWindowDimensions, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import * as Clipboard from 'expo-clipboard';
import { Screen, Press, Icon, Figure, Skeleton, EmptyState } from '@/ui';
import { Hero, Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color, font } from '@/theme/tokens';
import { Comment, CommentRow, CommentOptionsSheet, MonoAvatar } from '@/components/social';

/**
 * Feed · Comments (design/Comments.dc.html).
 * A white sheet over the look: header with the count, the thread (replies
 * indented, likes, Reply / ••• per comment) and a composer that keeps 34 pt
 * under the field and rides above the keyboard.
 */
const COMMENTS: Comment[] = [
  { id: '1', mono: 'MV', avBg: '#1A1A1A', avFg: '#FFFFFF', who: 'maisonverre', badge: 'Designer', when: '2h', text: 'Wearing the blazer one size up, exactly as we intended. Thank you for the six angles.', likes: 842, reply: false, angle: '' },
  { id: '2', mono: 'NW', avBg: '#E4DDCD', avFg: '#1A1A1A', who: 'noor.wears', badge: 'Stylist', when: '1h', text: 'It was made for this. Sized up for the shoulder.', likes: 210, reply: true, angle: '' },
  { id: '3', mono: 'KM', avBg: '#5E3D2B', avFg: '#FFFFFF', who: 'kofi.m', badge: '', when: '3h', text: 'The 3/4 angle sells the drape.', likes: 96, reply: false, angle: 'See the 3/4 angle' },
  { id: '4', mono: 'JK', avBg: '#BFD8D2', avFg: '#1A1A1A', who: 'jules.k', badge: '', when: '4h', text: 'What size are the loafers? Debating a 38 or 39.', likes: 12, reply: false, angle: '' },
  { id: '5', mono: 'LA', avBg: '#E4DDCD', avFg: '#1A1A1A', who: 'lune.atelier', badge: 'Designer', when: '4h', text: 'They run true. Noor is in a 38.', likes: 54, reply: true, angle: '' },
  { id: '6', mono: 'RO', avBg: '#CBCBC7', avFg: '#1A1A1A', who: 'r.okafor', badge: '', when: '5h', text: 'Saving this whole look to my winter book.', likes: 8, reply: false, angle: '' },
];
const BASE_COUNT = 312;
const PANEL_H = 620;

/** Where a name goes: you → Profile, a house → Designer, anyone else → PersonProfile. */
const profileHref = (who: string): Href => (who === 'noor.wears' || who === 'you' ? '/Profile' : /atelier|verre/.test(who) ? '/Designer' : '/PersonProfile');

export default function CommentsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [hidden, setHidden] = useState<string[]>([]);
  const [mine, setMine] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [cm, setCm] = useState<Comment | null>(null);
  const [cmToast, setCmToast] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const ok = draft.trim().length > 0;
  const posted: Comment[] = mine.map((m, i) => ({ id: `me${i}`, mono: 'ME', avBg: color.oxblood, avFg: color.paper, who: 'you', badge: 'Posted', when: 'now', text: m, likes: 0, reply: false, angle: '' }));
  const list = posted.concat(COMMENTS.filter((c) => !hidden.includes(c.id)));
  const count = BASE_COUNT + mine.length;
  const topH = Math.max(insets.top + 80, height - PANEL_H);

  const closeComments = () => (router.canGoBack() ? router.back() : router.navigate('/Main'));
  const replyTo = (who: string) => {
    setDraft(`@${who} `);
    input.current?.focus();
  };
  const post = () => {
    if (!ok) return;
    setMine((m) => [draft.trim(), ...m]);
    setDraft('');
  };
  const leaveTo = (href: Href) => {
    setCm(null);
    router.push(href);
  };

  return (
    <Screen dark background="#CBCBC7">
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '30%', backgroundColor: color.darkStage }} />
      <View pointerEvents="none" style={{ position: 'absolute', top: 40, left: 0, right: 0, height: Math.max(topH + 60, 200), alignItems: 'center', justifyContent: 'flex-end' }}>
        <Hero>
          <Figure height={Math.max(topH + 60, 200)} jacket={color.sand} trouser={color.sand} />
        </Hero>
      </View>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
        <Press accessibilityLabel="Close comments" pressScale={1} onPress={closeComments} style={{ height: topH, backgroundColor: 'rgba(17,17,17,.35)' }} />
        <View accessibilityLabel="Comments" style={{ flex: 1, backgroundColor: color.paper, borderTopLeftRadius: 22, borderTopRightRadius: 22 }}>
          <View style={{ alignItems: 'center', paddingTop: 8 }}>
            <View accessible={false} style={{ width: 40, height: 4, borderRadius: 2, backgroundColor: color.lineStrong }} />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 6, paddingBottom: 8, paddingLeft: 16, paddingRight: 4, borderBottomWidth: 1, borderBottomColor: color.line }}>
            <View>
              <Label letterSpacing={1.5} color={color.sub}>
                Look 01 · Cream Tailoring
              </Label>
              <Text size={20} accessibilityRole="header">
                {count} comments
              </Text>
            </View>
            <Press accessibilityLabel="Close" onPress={closeComments} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="close" size={18} strokeWidth={1.5} />
            </Press>
          </View>

          {loading ? (
            <View accessibilityLabel="Loading comments" style={{ flex: 1, paddingHorizontal: 16 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View key={i} style={{ flexDirection: 'row', gap: 10, paddingTop: 14, paddingBottom: 10, marginLeft: i === 1 ? 44 : 0 }}>
                  <Skeleton width={34} height={34} radius={17} />
                  <View style={{ flex: 1, gap: 8, paddingTop: 4 }}>
                    <Skeleton width="40%" height={10} />
                    <Skeleton width={i % 2 ? '70%' : '90%'} height={12} />
                  </View>
                </View>
              ))}
            </View>
          ) : list.length === 0 ? (
            <EmptyState glyph="◎" title="No comments yet" body="Be the first to say something about this look." style={{ flex: 1 }} />
          ) : (
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 8 }} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive" showsVerticalScrollIndicator={false} accessibilityRole="list">
              <Rise>
                {list.map((c) => (
                  <CommentRow
                    key={c.id}
                    comment={c}
                    liked={!!liked[c.id]}
                    onLike={() => setLiked((s) => ({ ...s, [c.id]: !s[c.id] }))}
                    onReply={() => replyTo(c.who)}
                    onMore={() => {
                      setCmToast('');
                      setCm(c);
                    }}
                    onWho={() => router.push(profileHref(c.who))}
                    onAngle={() => router.push('/Angles')}
                  />
                ))}
              </Rise>
            </ScrollView>
          )}

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 10, paddingRight: 12, paddingLeft: 16, paddingBottom: Math.max(insets.bottom, 34), borderTopWidth: 1, borderTopColor: color.line }}>
            <MonoAvatar mono="ME" bg={color.sand} />
            <View style={{ flex: 1, height: 44, borderRadius: 22, backgroundColor: color.field, justifyContent: 'center', paddingHorizontal: 14 }}>
              <TextInput
                ref={input}
                accessibilityLabel="Add a comment"
                value={draft}
                onChangeText={setDraft}
                placeholder="Add a comment… tag a piece with #"
                placeholderTextColor={color.placeholder}
                selectionColor={color.oxblood}
                returnKeyType="send"
                onSubmitEditing={post}
                blurOnSubmit={false}
                style={{ height: 44, padding: 0, fontFamily: font.regular, fontSize: 14, color: color.ink }}
              />
            </View>
            <Press accessibilityLabel="Post" accessibilityState={{ disabled: !ok }} onPress={post} style={{ height: 44, paddingHorizontal: 6, justifyContent: 'center' }}>
              <Label letterSpacing={1.8} weight={600} color={ok ? color.ink : color.placeholder}>
                Post
              </Label>
            </Press>
          </View>
        </View>
      </KeyboardAvoidingView>

      <CommentOptionsSheet
        who={cm?.who ?? null}
        toast={cmToast}
        onClose={() => setCm(null)}
        onReply={() => {
          if (cm) replyTo(cm.who);
          setCm(null);
        }}
        onCopy={() => {
          if (cm) void Clipboard.setStringAsync(cm.text);
          setCmToast('Copied');
        }}
        onHide={() => {
          if (cm) setHidden((h) => h.concat(cm.id));
          setCm(null);
        }}
        onReport={() => leaveTo('/Report')}
        onBlock={() => leaveTo('/Block')}
      />
    </Screen>
  );
}
