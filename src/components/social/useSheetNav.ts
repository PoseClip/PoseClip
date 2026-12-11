import { useCallback, useEffect, useRef } from 'react';
import { Href, useRouter } from 'expo-router';
import { useSheetClose } from '@/ui';

/** How long the kit's SheetScreen waits before popping the route (Sheet.tsx: 220 ms). */
const SHEET_CLOSE_MS = 220;

/**
 * Navigation from inside a sheet route (Unfollow, Block, LookOptions, Report).
 *  - close(): slide the sheet down and pop back to the screen under it. When the
 *    sheet was opened by a link with nothing beneath, go to `under` (the screen
 *    the design draws behind the scrim: Look, Designer…) instead of the kit's Main.
 *  - toSheet(href): swap this sheet for another sheet route (Report → Block).
 *  - toScreen(href): close the sheet, then push the screen the design links to.
 *  - toRoot(href): close the sheet, then return to a screen already in the stack (Done → Main).
 */
export function useSheetNav({ under }: { under: Href }) {
  const router = useRouter();
  const kitClose = useSheetClose();
  const close = useCallback(() => {
    if (router.canGoBack()) kitClose();
    else router.replace(under);
  }, [kitClose, router, under]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const after = useCallback(
    (fn: () => void) => {
      close();
      timer.current = setTimeout(fn, SHEET_CLOSE_MS + 40);
    },
    [close],
  );

  const toSheet = useCallback((href: Href) => router.replace(href), [router]);
  const toScreen = useCallback((href: Href) => after(() => router.push(href)), [after, router]);
  const toRoot = useCallback((href: Href) => after(() => router.navigate(href)), [after, router]);

  return { close, toSheet, toScreen, toRoot };
}
