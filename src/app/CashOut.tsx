import React, { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen, ScreenScroll, Header, BottomBar, Press, Icon } from "@/ui";
import { Rise } from "@/motion";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { canCashOut, formatUSD } from "@/lib/rules/fees";
import { PayButton } from "@/components/orders";
import { mailTo } from "@/components/help";
import {
  FormHead,
  StatusChip,
  TickRow,
  InlineTextLink,
  DoneBanner,
  PayoutMethodCard,
  ReviewLine,
  instantPayoutFee,
  appleInstantTransferFee,
  INSTANT_PAYOUT_RATE,
  TOP_CREATOR_SALES_CENTS,
} from "@/components/wallet";

/**
 * Creator credit · Cash out (design/CashOut.dc.html).
 * Available balance, 1 · Tax information (→ TaxInfo), 2 · payout method (Chase checking, free;
 * Apple Pay instant at 1.5%, Top creators only), 3 · review box and the agree checkbox
 * (→ CreatorPayTerms), then the bottom button pays out and shows the sent state.
 * The button is gated by canCashOut() from fees.ts (tax form first).
 *
 * Search params (the design's data-props):
 *   ?tier=Standard (default) | Top creator
 *   ?tax=Missing (default) | On file
 */
const AVAILABLE_CENTS = 62000;

type Method = "bank" | "apple";

export default function CashOutScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tier?: string; tax?: string }>();
  const top = params.tier === "Top creator";
  const taxOnFile = params.tax === "On file";
  const [m, setM] = useState<Method>("bank");
  const [agree, setAgree] = useState(false);
  const [sent, setSent] = useState(false);

  const gate = canCashOut(AVAILABLE_CENTS, taxOnFile);
  const ready = gate.ok && !sent && agree;
  const apple = m === "apple";
  const fee = instantPayoutFee(AVAILABLE_CENTS);
  const net = AVAILABLE_CENTS - fee;
  const available = formatUSD(AVAILABLE_CENTS, { cents: true });
  const feeStr = formatUSD(fee, { cents: true });
  const netStr = formatUSD(net, { cents: true });
  const getStr = apple ? netStr : available;
  const pct = `${Math.round(INSTANT_PAYOUT_RATE * 1000) / 10}%`;

  const methods = [
    {
      id: "bank" as const,
      name: "Chase checking •• 2290",
      when: top
        ? "Every Friday · arrives in 1 to 3 business days"
        : "On Dec 15 · arrives in 1 to 3 business days",
      fee: `Free (${formatUSD(0, { cents: true })})`,
      get: available,
      mono: "CH",
      note: "",
      ok: true,
    },
    {
      id: "apple" as const,
      name: "Apple Pay · Visa debit •• 4242",
      when: top
        ? "Instant · in your Wallet in minutes"
        : "Instant · Top creators only",
      fee: `${pct} (${feeStr})`,
      get: netStr,
      mono: "Pay",
      note: top
        ? ""
        : `Unlock with ${formatUSD(TOP_CREATOR_SALES_CENTS, { cents: false })} in sales over 90 days.`,
      ok: top,
    },
  ];

  const cash = () => {
    if (!ready) return;
    // TODO(server): call supabase.rpc('cash_out', { p_amount_cents, p_method: m }); it checks the gate and the balance in one transaction and records the ledger row. Never log payout details.
    setSent(true);
  };

  const cashLabel = !taxOnFile
    ? "Add tax info to cash out"
    : sent
      ? apple
        ? `Sent · ${netStr} to Apple Pay ✓`
        : `Scheduled · ${available}`
      : !agree
        ? "Agree to the terms to continue"
        : apple
          ? `Agree and get ${netStr} now`
          : `Agree and pay out ${available}`;

  return (
    <Screen>
      <Header backHref="/CreatorEarnings" />
      <ScreenScroll bottomBar={108}>
        <Rise>
          <FormHead eyebrow="Creator credit" title="Cash out" />
          <View
            style={{
              marginHorizontal: 16,
              padding: 16,
              borderRadius: 16,
              backgroundColor: color.surface,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 12,
            }}
          >
            <View style={{ gap: 2, flex: 1 }}>
              <Label color={color.sub}>Available</Label>
              <Text size={12} color={color.sub}>
                {top
                  ? "Top creator · per order, instant transfer free"
                  : "Paid per order, as each return window closes"}
              </Text>
            </View>
            <Text size={34} weight={300}>
              {available}
            </Text>
          </View>

          <View
            accessibilityLabel="Tax information"
            style={{ paddingTop: 18, paddingHorizontal: 16 }}
          >
            <Label color={color.sub}>1 · Tax information</Label>
            <Press
              accessibilityRole="link"
              pressScale={1}
              onPress={() => router.push("/TaxInfo")}
              style={{
                minHeight: 64,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                borderBottomWidth: 1,
                borderBottomColor: color.line,
                paddingVertical: 8,
              }}
            >
              <View style={{ flex: 1 }}>
                <Text size={15}>
                  {taxOnFile
                    ? "Form W-9 · Noor Williams"
                    : "Add your tax information"}
                </Text>
                <Text size={12} color={color.sub}>
                  {taxOnFile
                    ? "SSN •••-••-6789 · checked with the IRS"
                    : "Form W-9 if you’re a US person, W-8BEN if not. Takes 3 minutes."}
                </Text>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <StatusChip
                  label={taxOnFile ? "On file" : "Needed once"}
                  tone={taxOnFile ? "ok" : "needed"}
                />
                <Icon name="chevronRight" size={16} color={color.sub} />
              </View>
            </Press>
          </View>

          <View
            accessibilityLabel="Send to"
            style={{ paddingTop: 16, paddingHorizontal: 16 }}
          >
            <Label letterSpacing={1.5} color={color.sub}>
              2 · Choose how to get paid
            </Label>
            <View
              accessibilityRole="radiogroup"
              accessibilityLabel="Payout method"
              style={{ gap: 8, marginTop: 10 }}
            >
              {methods.map((x) => (
                <PayoutMethodCard
                  key={x.id}
                  name={x.name}
                  when={x.when}
                  mono={x.mono}
                  darkMono={x.id === "apple"}
                  fee={x.fee}
                  get={x.get}
                  note={x.note || undefined}
                  selected={m === x.id}
                  disabled={!x.ok}
                  onPress={() => {
                    setM(x.id);
                    setAgree(false);
                    setSent(false);
                  }}
                />
              ))}
            </View>
          </View>

          <View
            accessibilityLabel="Review and agree"
            style={{ paddingTop: 18, paddingHorizontal: 16 }}
          >
            <Label letterSpacing={1.5} color={color.sub}>
              3 · Review and agree
            </Label>
            <View
              style={{
                marginTop: 10,
                paddingVertical: 14,
                paddingHorizontal: 16,
                borderRadius: 14,
                borderWidth: 1.5,
                borderColor: color.ink,
              }}
            >
              <ReviewLine label="Cashing out" amount={available} />
              <ReviewLine
                label={
                  apple
                    ? `POSECLIP instant payout fee (${pct})`
                    : "POSECLIP fee"
                }
                amount={apple ? `−${feeStr}` : formatUSD(0, { cents: true })}
                strong
              />
              <ReviewLine
                label="Apple’s cut of this payout"
                amount={formatUSD(0, { cents: true })}
                strong
              />
              <View
                style={{
                  paddingTop: 8,
                  marginTop: 6,
                  borderTopWidth: 1,
                  borderTopColor: color.ink,
                }}
              >
                <ReviewLine
                  label="You receive"
                  amount={getStr}
                  strong
                  size={17}
                />
              </View>
              <Text size={12} color={color.sub} style={{ marginTop: 4 }}>
                {apple
                  ? "On Visa debit •• 4242 in Apple Wallet, in minutes."
                  : "To Chase •• 2290 tomorrow."}
              </Text>
              {apple ? (
                <Text
                  size={12}
                  lineHeight={1.5}
                  color={color.body}
                  style={{ marginTop: 10 }}
                >
                  <Text size={12} weight={600} color={color.body}>
                    Apple doesn’t charge to receive this payout.
                  </Text>{" "}
                  If it lands on your Apple Cash card and you later move it to
                  your bank with Apple’s Instant Transfer,{" "}
                  <Text size={12} weight={600} color={color.body}>
                    Apple charges 1.7% (25¢ minimum, $25 maximum)
                  </Text>
                  ; on {netStr} that’s{" "}
                  <Text size={12} weight={600} color={color.body}>
                    {formatUSD(appleInstantTransferFee(net), { cents: true })}
                  </Text>
                  . Apple’s standard transfer to your bank in 1 to 3 business
                  days is free. Apple sets these fees, not POSECLIP.
                </Text>
              ) : null}
            </View>
            <TickRow
              checked={agree}
              onChange={setAgree}
              accessibilityLabel={`I agree to the payout terms and to ${apple ? `a ${feeStr} fee, so I receive ${netStr}` : `receive ${available} with no fee`}`}
              style={{ paddingTop: 14 }}
            >
              I agree to the{" "}
              <InlineTextLink
                size={13}
                color={color.ink}
                onPress={() => router.push("/CreatorPayTerms")}
              >
                payout terms
              </InlineTextLink>{" "}
              and to{" "}
              <Text size={13} weight={600}>
                {apple
                  ? `a ${feeStr} fee, so I receive ${netStr}`
                  : `receive ${available} with no fee`}
              </Text>
              .
            </TickRow>
          </View>

          {sent ? (
            <DoneBanner
              style={{
                marginTop: 14,
                marginHorizontal: 16,
                paddingVertical: 14,
              }}
            >
              {available}{" "}
              {apple
                ? `minus the ${feeStr} fee: ${netStr} is on your Visa debit •• 4242 in Apple Wallet.`
                : "goes to Chase •• 2290 tomorrow, free."}
            </DoneBanner>
          ) : null}

          <Text
            size={12}
            lineHeight={1.5}
            color={color.sub}
            style={{ margin: 16, marginTop: 14 }}
          >
            If we pay you $2,000 or more in a calendar year, we send you a Form
            1099-NEC by January 31. Without tax information, the law requires us
            to hold back 24% of payouts (backup withholding). Credit from a sale
            stays pending until that order’s return window closes, then it’s
            released the same day. No minimum.{" "}
            <InlineTextLink onPress={() => router.push("/CreatorPayTerms")}>
              How you get paid
            </InlineTextLink>
            . Tax questions:{" "}
            <InlineTextLink onPress={() => mailTo("tax@poseclip.com")}>
              tax@poseclip.com
            </InlineTextLink>
            .
          </Text>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        <PayButton
          label={cashLabel}
          disabled={!ready}
          onPress={cash}
          accessibilityLabel={cashLabel}
        />
      </BottomBar>
    </Screen>
  );
}
