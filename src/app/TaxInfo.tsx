import React, { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Screen, ScreenScroll, Header, Row, Switch, Press } from "@/ui";
import { Rise } from "@/motion";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { formatUSD } from "@/lib/rules/fees";
import { mailTo } from "@/components/help";
import { FormHead, TaxStatusCard, InlineTextLink } from "@/components/wallet";

/**
 * Creator credit · Tax information (design/TaxInfo.dc.html).
 * Status card (Needed / On file, with "Update tax information" → the form on file),
 * "Which applies to you?" (→ TaxW9, → TaxW8BEN) while nothing is on file, tax documents,
 * the email-instead-of-post switch and the fine print. Back goes to CreatorEarnings.
 *
 * Search params (the design's data-props):
 *   ?status=Not started (default) | W-9 on file | W-8BEN on file
 */
type Status = "Not started" | "W-9 on file" | "W-8BEN on file";

const STATUS: Record<
  Status,
  {
    title: string;
    chip: string;
    ok: boolean;
    line: string;
    href?: "/TaxW9" | "/TaxW8BEN";
  }
> = {
  "Not started": {
    title: "No tax information yet",
    chip: "Needed",
    ok: false,
    line: "You can keep earning credit. You’ll need this before you cash out.",
  },
  "W-9 on file": {
    title: "Form W-9 · Noor Williams",
    chip: "On file",
    ok: true,
    line: "Individual · SSN •••-••-6789 · signed Dec 2, 2026 · checked with the IRS",
    href: "/TaxW9",
  },
  "W-8BEN on file": {
    title: "Form W-8BEN · Noor Williams",
    chip: "On file",
    ok: true,
    line: "United Kingdom · foreign tax ID •••• 4417 · signed Dec 2, 2026 · valid until Dec 31, 2029",
    href: "/TaxW8BEN",
  },
};

const EARNED_2026_CENTS = 134000;

export default function TaxInfoScreen() {
  const params = useLocalSearchParams<{ status?: string }>();
  const status: Status =
    params.status === "W-9 on file" || params.status === "W-8BEN on file"
      ? params.status
      : "Not started";
  const st = STATUS[status];
  const [email, setEmail] = useState(false);

  return (
    <Screen>
      <Header backHref="/CreatorEarnings" />
      <ScreenScroll>
        <Rise>
          <FormHead
            eyebrow="Creator credit"
            title="Tax information"
            intro="We need this once before your first cash-out. It decides which tax form we send you and whether any tax is held back."
          />
          <TaxStatusCard
            title={st.title}
            chip={st.chip}
            tone={st.ok ? "ok" : "needed"}
            line={st.line}
            updateHref={st.href}
          />

          {status === "Not started" ? (
            <View style={{ paddingTop: 18, paddingHorizontal: 16 }}>
              <Label color={color.sub}>Which applies to you?</Label>
              <Row
                title="I’m a US person"
                detail="US citizen or resident, or a US business · Form W-9"
                href="/TaxW9"
                minHeight={72}
              />
              <Row
                title="I’m not a US person"
                detail="Individual living outside the US · Form W-8BEN"
                href="/TaxW8BEN"
                minHeight={72}
              />
              <Text
                size={12}
                lineHeight={1.5}
                color={color.sub}
                style={{ marginTop: 10 }}
              >
                A business outside the US uses Form W-8BEN-E. Email{" "}
                <InlineTextLink onPress={() => mailTo("tax@poseclip.com")}>
                  tax@poseclip.com
                </InlineTextLink>{" "}
                and we’ll send it.
              </Text>
            </View>
          ) : null}

          <View
            accessibilityLabel="Tax documents"
            style={{ paddingTop: 20, paddingHorizontal: 16 }}
          >
            <Label color={color.sub}>Tax documents</Label>
            <Row
              title="2026 earnings so far"
              detail={
                status === "W-8BEN on file"
                  ? "Reported on Form 1042-S if any US tax applies"
                  : "Form 1099-NEC if we pay you $2,000 or more this year"
              }
              right={
                <Text size={15}>
                  {formatUSD(EARNED_2026_CENTS, { cents: true })}
                </Text>
              }
            />
            <Row
              title="2025 · Form 1099-NEC"
              detail="Not issued: under the $600 limit for 2025"
              right={
                <Text size={12} color={color.placeholder}>
                  None
                </Text>
              }
            />
          </View>

          <View style={{ paddingTop: 8, paddingHorizontal: 16 }}>
            <Press
              accessibilityRole="switch"
              accessibilityLabel="Get tax forms by email instead of post"
              accessibilityState={{ checked: email }}
              pressScale={1}
              onPress={() => setEmail((v) => !v)}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 14,
                paddingVertical: 12,
              }}
            >
              <View style={{ flex: 1, gap: 3 }}>
                <Text size={15}>Get tax forms by email instead of post</Text>
                <Text size={12} lineHeight={1.5} color={color.sub}>
                  We’ll email you when your form is ready to download as a PDF.
                  You can switch back to paper, or ask for a paper copy, any
                  time. This choice stays until you change it.
                </Text>
              </View>
              <View
                pointerEvents="none"
                importantForAccessibility="no-hide-descendants"
                style={{ marginTop: 2 }}
              >
                <Switch
                  value={email}
                  onValueChange={setEmail}
                  accessibilityLabel="Get tax forms by email instead of post"
                />
              </View>
            </Press>
          </View>

          <Text
            size={12}
            lineHeight={1.5}
            color={color.sub}
            style={{ marginTop: 8, marginHorizontal: 16, marginBottom: 16 }}
          >
            You must be 18 or older to be paid on POSECLIP. Your tax ID is
            encrypted and only used for tax reporting. We check your name and
            number with the IRS. Questions about your forms:{" "}
            <InlineTextLink onPress={() => mailTo("tax@poseclip.com")}>
              tax@poseclip.com
            </InlineTextLink>
            . POSECLIP can’t give tax advice; talk to a tax professional about
            your situation.
          </Text>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
