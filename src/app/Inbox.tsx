import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, Press, Icon, TabBar, Skeleton, EmptyState, ErrorState } from '@/ui';
import { Rise } from '@/motion';
import { Text, Label } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { useListLoad } from '@/components/profile';
import { FOLDERS, Folder, THREADS, ThreadRow, FolderTabs, SearchBox } from '@/components/inbox';

/**
 * Inbox (design/Inbox.dc.html).
 * "Inbox · N unread", a message search, Primary / Requests / Sellers folders with
 * their unread counts, and one row per thread opening /Chat?thread=<id>.
 * Back goes to Profile; the pencil opens New message.
 *
 * Search params (for previewing states):
 *   state  — 'loading' | 'empty' | 'error' (default: the sample threads)
 *   folder — 'Primary' | 'Requests' | 'Sellers' (default: Primary)
 *   e.g. /Inbox?state=empty · /Inbox?folder=Requests
 *
 * Tab bar (via <TabBar active="me" />): '/Main', '/Runway', '/Capture', '/Highlights', '/Profile'.
 */
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const isFolder = (v: string | undefined): v is Folder => !!v && (FOLDERS as string[]).includes(v);

export default function InboxScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ state?: string | string[]; folder?: string | string[] }>();
  const preview = first(params.state);
  const startFolder = first(params.folder);
  const [folder, setFolder] = useState<Folder>(isFolder(startFolder) ? startFolder : 'Primary');
  const [q, setQ] = useState('');

  const all = useMemo(() => (preview === 'empty' ? [] : THREADS), [preview]);
  const { status, retry } = useListLoad(all.length, preview, 600);
  const unread = all.filter((t) => t.unread).length;
  const counts = useMemo(() => Object.fromEntries(FOLDERS.map((f) => [f, all.filter((t) => t.folder === f && t.unread).length])) as Record<Folder, number>, [all]);
  const needle = q.trim().toLowerCase();
  const threads = all.filter((t) => t.folder === folder && (!needle || t.person.name.toLowerCase().includes(needle) || t.snip.toLowerCase().includes(needle)));

  return (
    <Screen>
      <ScreenScroll tabBar keyboardDismissMode="on-drag">
        <Rise>
          <Header
            backHref="/Profile"
            backLabel="Back to profile"
            center={null}
            right={
              <Press accessibilityLabel="New message" onPress={() => router.push('/NewMessage')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="edit" size={20} strokeWidth={1.4} />
              </Press>
            }
          />
          <View style={{ paddingHorizontal: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12 }}>
            <Text size={36} weight={300} accessibilityRole="header">
              Inbox
            </Text>
            {status === 'loading' ? (
              <Skeleton width={72} height={11} style={{ marginBottom: 8 }} />
            ) : (
              <Label letterSpacing={1.5} color={color.sub} style={{ marginBottom: 8 }} accessibilityLiveRegion="polite">
                {unread} unread
              </Label>
            )}
          </View>
          <SearchBox label="Search messages" value={q} onChangeText={setQ} containerStyle={{ marginTop: 12, marginHorizontal: 16 }} />
          <FolderTabs tabs={FOLDERS} value={folder} onChange={setFolder} counts={counts} />

          {status === 'loading' ? (
            <View accessibilityLabel="Loading messages">
              {[0, 1, 2, 3, 4].map((i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#F0F0ED' }}>
                  <Skeleton width={48} height={48} radius={24} />
                  <View style={{ flex: 1, gap: 8 }}>
                    <Skeleton width={i % 2 ? '45%' : '35%'} height={12} />
                    <Skeleton width={i % 3 ? '85%' : '65%'} height={10} />
                  </View>
                  <Skeleton width={28} height={9} />
                </View>
              ))}
            </View>
          ) : status === 'error' ? (
            <ErrorState what="your inbox" onRetry={retry} style={{ paddingVertical: 48 }} />
          ) : status === 'empty' ? (
            <EmptyState glyph="◎" title="No messages here yet." body="When someone writes to you, or a seller updates an order, it shows up here." actionLabel="New message" actionHref="/NewMessage" style={{ paddingVertical: 48 }} />
          ) : threads.length === 0 ? (
            <Text size={14} color={color.sub} align="center" style={{ marginVertical: 40, marginHorizontal: 16 }} accessibilityLiveRegion="polite">
              {needle ? `No messages match “${q.trim()}”.` : 'No messages here yet.'}
            </Text>
          ) : (
            <View accessibilityRole="list">
              {threads.map((t) => (
                <ThreadRow key={t.id} thread={t} onPress={() => router.push({ pathname: '/Chat', params: { thread: t.id } })} />
              ))}
            </View>
          )}
        </Rise>
      </ScreenScroll>
      <TabBar active="me" />
    </Screen>
  );
}
