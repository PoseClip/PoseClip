import React, { useState } from "react";
import { View } from "react-native";
import { Screen, ScreenScroll, Header, ScreenTitle } from "@/ui";
import { Rise } from "@/motion";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import { COLLAB_CREATOR_SHARE } from "@/lib/rules/fees";
import { ScoreBar, TierRow } from "@/components/wallet";

/**
 * Creator · Fit Score (design/FitScore.dc.html).
 * The score (64 pt) and collab split, an 8 pt meter, a one-line explainer and the tier table
 * (Building / Good / Great / Exact); tapping a tier previews that score, as in the design.
 * "How it’s worked out" card and the brands note. Back → CreatorEarnings. No search params.
 * The design draws a bar, not a ring, so the meter is ScoreBar.
 */
const TIERS = [
  {
    name: "Building",
    returns: "Over 20%",
    range: "0–49",
    score: 40,
    target: "",
  },
  {
    name: "Good",
    returns: "12–20%",
    range: "50–74",
    score: 62,
    target: "under 20%",
  },
  {
    name: "Great",
    returns: "6–12%",
    range: "75–89",
    score: 80,
    target: "under 12%",
  },
  {
    name: "Exact",
    returns: "Under 6%",
    range: "90+",
    score: 96,
    target: "under 6%",
  },
] as const;

const split = `${Math.round(COLLAB_CREATOR_SHARE * 100)}%`;

export default function FitScoreScreen() {
  const [t, setT] = useState(2);
  const cur = TIERS[t];
  const next = TIERS[t + 1];
  const line = next
    ? `Your picks get returned ${cur.returns.toLowerCase()} of the time. Get it ${next.target} to reach ${next.name}.`
    : "Top score. Shoppers almost always keep what you recommend.";

  return (
    <Screen>
      <Header backHref="/CreatorEarnings" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle
            title="Fit Score"
            right={
              <Label color={color.sub} accessibilityElementsHidden>
                Creator
              </Label>
            }
          />
          <View style={{ padding: 16, gap: 16 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-end",
                justifyContent: "space-between",
              }}
            >
              <View
                accessible
                accessibilityLabel={`Your Fit Score: ${cur.score}`}
                accessibilityLiveRegion="polite"
              >
                <Label color={color.sub}>Your Fit Score</Label>
                <Text size={64} weight={300} lineHeight={1}>
                  {cur.score}
                </Text>
              </View>
              <View
                accessible
                accessibilityLabel={`Collab split: ${split}`}
                style={{ alignItems: "flex-end" }}
              >
                <Label color={color.sub}>Collab split</Label>
                <Text size={34} weight={300} lineHeight={1.1}>
                  {split}
                </Text>
              </View>
            </View>
            <ScoreBar score={cur.score} />
            <Text size={13} lineHeight={1.5} color={color.sub}>
              {line}
            </Text>
            <View>
              <Label color={color.sub} style={{ paddingBottom: 6 }}>
                Return rate on your picks · Score
              </Label>
              {TIERS.map((x, i) => (
                <TierRow
                  key={x.name}
                  name={x.name}
                  returns={x.returns}
                  range={x.range}
                  selected={t === i}
                  onPress={() => setT(i)}
                />
              ))}
            </View>
            <View
              style={{
                padding: 14,
                borderRadius: 14,
                backgroundColor: color.surface,
                gap: 6,
              }}
            >
              <Label color={color.sub}>How it’s worked out</Label>
              <Text size={13} lineHeight={1.55}>
                Returns for fit reasons (too big, too small, not as pictured) on
                pieces bought from your looks in the last 90 days. Damaged or
                changed-my-mind returns don’t count against you. Collab fees and
                brand-paid reviews pay you {split} at every score.
              </Text>
            </View>
            <Text size={12} lineHeight={1.5} color={color.sub}>
              Brands see your Fit Score on collab requests, so accurate creators
              get asked more often.
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
