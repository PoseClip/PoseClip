import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { formatUSD, splitCollab } from '@/lib/rules/fees';
import { FinePrint } from './PageIntro';
import { MoneyBox, MoneyLine } from './SummaryStat';
import { pct } from './liveData';

export interface OfferSplitProps {
  /** The whole budget in cents; creators' share and POSECLIP's fee come from splitCollab. */
  budgetCents: number;
  /** First line's label, e.g. "Budget (10 × $600)". */
  budgetLabel: string;
  /** Show the POSECLIP fee line (BrandCollabs) or not (AngleProofBrief). */
  showFee?: boolean;
  /** Put the budget last as a bold "You pay" total instead of first (AngleProofBrief). */
  totalLabel?: string;
  /** Extra lines before the split (e.g. "Per piece, per creator", "Shoots"). */
  lines?: { label: string; amount: string }[];
  note?: string;
  style?: StyleProp<ViewStyle>;
}

/** The brand's collab money box: budget, creators get 85%, POSECLIP fee 15%, all from splitCollab. */
export function OfferSplit({ budgetCents, budgetLabel, showFee = true, totalLabel, lines, note, style }: OfferSplitProps) {
  const split = splitCollab(budgetCents);
  return (
    <MoneyBox style={style}>
      {lines?.map((l) => <MoneyLine key={l.label} label={l.label} amount={l.amount} />)}
      {totalLabel ? null : <MoneyLine label={budgetLabel} amount={formatUSD(budgetCents)} />}
      <MoneyLine label={totalLabel ? `Creators get ${pct(split.creatorShare)}` : `Creators get (${pct(split.creatorShare)})`} amount={formatUSD(split.creatorCents)} />
      {showFee ? <MoneyLine label={`POSECLIP fee (${pct(1 - split.creatorShare)})`} amount={formatUSD(split.poseclipCents)} /> : null}
      {totalLabel ? <MoneyLine label={totalLabel} amount={formatUSD(budgetCents)} weight={600} /> : null}
      {note ? <FinePrint>{note}</FinePrint> : null}
    </MoneyBox>
  );
}
