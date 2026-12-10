import React, { useEffect, useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Screen,
  ScreenScroll,
  Header,
  ScreenTitle,
  Press,
  Icon,
  Skeleton,
  EmptyState,
  ErrorState,
} from "@/ui";
import { Rise } from "@/motion";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { formatUSD } from "@/lib/rules/fees";
import { UnderlineTabs } from "@/components/settings";
import { WalletItemRow } from "@/components/wallet";

/**
 * Wallet · payment & addresses (design/Wallet.dc.html).
 * Payment / Addresses tabs; each saved card or address has a badge, Default / Set default
 * and a two-step Remove (the default can't be removed). "+ Add a card" (→ WalletAddCard) or
 * "+ Add an address" (→ WalletAddAddress); on Payment, the POSECLIP credit row (→ CreatorEarnings)
 * and the Stripe note. Back → Settings.
 *
 * Search params:
 *   ?tab=pay (default) | addr
 *   ?state=loading | empty | error   (preview the list states; default loads sample data in ~600 ms)
 * The empty copy is neutral (AppStates has no wallet state).
 */
type Tab = "pay" | "addr";
type Item = { name: string; meta: string; badge: string };

const DATA: Record<Tab, Item[]> = {
  pay: [
    { name: "Apple Pay", meta: "iPhone 16 Pro", badge: "PAY" },
    { name: "Visa", meta: "•• 4821 · Expires 08/28", badge: "VISA" },
    { name: "Mastercard", meta: "•• 1190 · Expires 02/27", badge: "MC" },
  ],
  addr: [
    {
      name: "Home",
      meta: "418 Halsey Street, Apt 3, Brooklyn, NY 11216",
      badge: "HOME",
    },
    {
      name: "Studio",
      meta: "55 Water Street, Unit 4B, Brooklyn, NY 11201",
      badge: "WORK",
    },
  ],
};

const CREDIT_CENTS = 62000;

export default function WalletScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tab?: string; state?: string }>();
  const [tab, setTab] = useState<Tab>(params.tab === "addr" ? "addr" : "pay");
  const [def, setDef] = useState<Record<Tab, number>>({ pay: 0, addr: 0 });
  const [gone, setGone] = useState<string[]>([]);
  const [ask, setAsk] = useState<string | null>(null);
  const forced =
    params.state === "loading" ||
    params.state === "empty" ||
    params.state === "error"
      ? params.state
      : null;
  const [phase, setPhase] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (forced === "loading") return;
    const t = setTimeout(
      () => setPhase(forced === "error" && attempt === 0 ? "error" : "ready"),
      600,
    );
    return () => clearTimeout(t);
  }, [forced, attempt]);

  const retry = () => {
    setPhase("loading");
    setAttempt((a) => a + 1);
  };

  const isPay = tab === "pay";
  const items =
    forced === "empty"
      ? []
      : DATA[tab]
          .map((row, i) => ({ ...row, i, key: tab + i }))
          .filter((x) => !gone.includes(x.key));

  let list: React.ReactNode;
  if (phase === "loading") {
    list = (
      <View style={{ paddingHorizontal: 16 }}>
        {[0, 1, 2].map((k) => (
          <View
            key={k}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 12,
              minHeight: 72,
              borderBottomWidth: 1,
              borderBottomColor: color.line,
            }}
          >
            <Skeleton width={44} height={30} radius={5} />
            <View style={{ flex: 1, gap: 6 }}>
              <Skeleton width="45%" height={14} />
              <Skeleton width="70%" height={11} />
            </View>
          </View>
        ))}
      </View>
    );
  } else if (phase === "error") {
    list = (
      <ErrorState
        what={isPay ? "your payment methods" : "your addresses"}
        onRetry={retry}
        style={{ paddingVertical: 40 }}
      />
    );
  } else if (items.length === 0) {
    list = (
      <EmptyState
        glyph="◻"
        title={isPay ? "No payment methods yet" : "No addresses yet"}
        body={
          isPay
            ? "Add a card to check out faster."
            : "Add an address so orders know where to go."
        }
        style={{ paddingVertical: 32 }}
      />
    );
  } else {
    list = (
      <View accessibilityRole="list" style={{ paddingHorizontal: 16 }}>
        {items.map((x) => {
          const isDefault = def[tab] === x.i;
          return (
            <WalletItemRow
              key={x.key}
              name={x.name}
              meta={x.meta}
              badge={x.badge}
              isDefault={isDefault}
              confirming={ask === x.key}
              onMakeDefault={() => setDef((d) => ({ ...d, [tab]: x.i }))}
              onRemove={() => {
                if (isDefault) return;
                if (ask === x.key) {
                  // TODO(server): detach via the `wallet-remove-method` Supabase edge function (Stripe holds the card).
                  setGone((g) => g.concat(x.key));
                  setAsk(null);
                } else setAsk(x.key);
              }}
            />
          );
        })}
      </View>
    );
  }

  return (
    <Screen>
      <Header backHref="/Settings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Wallet" />
          <UnderlineTabs
            tabs={["Payment", "Addresses"]}
            value={isPay ? 0 : 1}
            onChange={(i) => {
              setTab(i === 0 ? "pay" : "addr");
              setAsk(null);
            }}
          />
          {list}
          <View style={{ padding: 16 }}>
            <Press
              accessibilityRole="link"
              onPress={() =>
                router.push(isPay ? "/WalletAddCard" : "/WalletAddAddress")
              }
              style={{
                height: 52,
                borderRadius: 26,
                borderWidth: 1,
                borderStyle: "dashed",
                borderColor: color.ink,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Label letterSpacing={2}>
                {isPay ? "+ Add a card" : "+ Add an address"}
              </Label>
            </Press>
          </View>
          {isPay ? (
            <View>
              <Press
                accessibilityRole="link"
                pressScale={0.98}
                onPress={() => router.push("/CreatorEarnings")}
                style={{
                  marginHorizontal: 16,
                  padding: 14,
                  backgroundColor: color.surface,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text size={15} weight={500}>
                    POSECLIP credit · {formatUSD(CREDIT_CENTS)}
                  </Text>
                  <Text size={12} color={color.body}>
                    Used first at checkout. Each sale’s credit is released the
                    day its return window closes.
                  </Text>
                </View>
                <Icon name="chevronRight" size={16} color={color.sub} />
              </Press>
              <Text
                size={12}
                color={color.sub}
                style={{
                  marginTop: 14,
                  marginHorizontal: 16,
                  marginBottom: 28,
                }}
              >
                To remove your default, make another one the default first.
                Removing a card doesn’t affect orders already placed. Cards are
                stored by Stripe. POSECLIP never sees the full number.
              </Text>
            </View>
          ) : null}
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
