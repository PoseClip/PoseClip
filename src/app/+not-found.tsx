import React from 'react';
import { Screen, Header, EmptyState } from '@/ui';

export default function NotFound() {
  return (
    <Screen>
      <Header />
      <EmptyState glyph="?" title="That page isn’t here" body="The link may be old, or the look was taken down." actionLabel="Back to the feed" actionHref="/Main" />
    </Screen>
  );
}
