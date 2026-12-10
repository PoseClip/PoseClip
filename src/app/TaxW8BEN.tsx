import React, { useState } from "react";
import { View } from "react-native";
import { Screen, ScreenScroll, Header, BottomBar, Button } from "@/ui";
import { Rise } from "@/motion";
import { Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import {
  FormHead,
  FormSection,
  LineField,
  MaskedField,
  SignatureField,
  TickRow,
  DoneBanner,
  FormError,
  digitsOnly,
  formatTin,
  formatDay,
} from "@/components/wallet";

/**
 * Creator credit · Form W-8BEN (design/TaxW8BEN.dc.html).
 * 1 · You (name, citizenship, date of birth), 2 · where you live (permanent address, no PO box,
 * optional mailing address), 3 · tax ID (foreign TIN or "not required", optional US TIN),
 * 4 · optional treaty claim, 5 · certification, typed signature and capacity box.
 * "Sign and submit" validates in the design's order, then shows the submitted panel and
 * "Continue to cash out" (→ CashOut). Back → TaxInfo. Tax IDs are masked with Show/Hide.
 * Every value lives in local state only: nothing is stored, logged or sent. No search params.
 */

/** DD / MM / YYYY as typed. */
const formatDob = (raw: string) => {
  const d = digitsOnly(raw).slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4, 8)]
    .filter(Boolean)
    .join(" / ");
};

export default function TaxW8BENScreen() {
  const now = new Date();
  const today = formatDay(now);
  // Valid until the end of the third calendar year after signing.
  const validUntil = formatDay(new Date(now.getFullYear() + 3, 11, 31));
  const [name, setName] = useState("Noor Williams");
  const [cit, setCit] = useState("United Kingdom");
  const [dob, setDob] = useState("");
  const [addr, setAddr] = useState("");
  const [res, setRes] = useState("United Kingdom");
  const [mail, setMail] = useState(false);
  const [mailAddr, setMailAddr] = useState("");
  const [ftin, setFtin] = useState("");
  const [noft, setNoft] = useState(false);
  const [ustin, setUstin] = useState("");
  const [treaty, setTreaty] = useState(false);
  const [sig, setSig] = useState("");
  const [cap, setCap] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  const edit = (set: (v: string) => void) => (v: string) => {
    set(v);
    setErr("");
  };

  const submit = () => {
    const e = !name.trim()
      ? "Add your full name."
      : !cit.trim()
        ? "Add your country of citizenship."
        : !/^\d{2}\s*\/\s*\d{2}\s*\/\s*\d{4}$/.test(dob.trim())
          ? "Add your date of birth as DD / MM / YYYY."
          : !addr.trim()
            ? "Add your permanent residence address."
            : /\b(p\.?\s?o\.?\s?box|c\/o)\b/i.test(addr)
              ? "Use a street address, not a PO box or care-of address."
              : !ftin.trim() && !noft
                ? "Add your tax ID, or tick that your country doesn’t require one."
                : sig.trim().toLowerCase() !== name.trim().toLowerCase()
                  ? "Type your name exactly as in step 1 to sign."
                  : !cap
                    ? "Tick the capacity to sign box."
                    : "";
    if (e) {
      setErr(e);
      return;
    }
    // TODO(server): send the W-8BEN to the `tax-form-w8ben` Supabase edge function (tax IDs encrypted at rest). Never log these values.
    setDone(true);
  };

  return (
    <Screen>
      <Header backHref="/TaxInfo" />
      <ScreenScroll form bottomBar={112}>
        <Rise>
          <FormHead
            eyebrow="Tax information · outside the US"
            title="Form W-8BEN"
            intro="Certificate of foreign status for individuals. It confirms you’re not a US person, and lasts until the end of the third year after you sign."
          />
          {done ? (
            <DoneBanner
              title="Form W-8BEN submitted"
              style={{ marginHorizontal: 16, marginBottom: 16 }}
            >
              {`Signed ${today} as ${name}, resident in ${res}. It’s valid until ${validUntil}; we’ll remind you before then. You can cash out now.`}
            </DoneBanner>
          ) : (
            <View style={{ gap: 14, paddingHorizontal: 16, paddingBottom: 16 }}>
              <FormSection title="1 · You" />
              <LineField
                label="Full name"
                value={name}
                onChangeText={edit(setName)}
                placeholder="As on your passport"
                autoComplete="name"
                textContentType="name"
                autoCapitalize="words"
              />
              <LineField
                label="Country of citizenship"
                value={cit}
                onChangeText={edit(setCit)}
                textContentType="countryName"
                autoCapitalize="words"
              />
              <LineField
                label="Date of birth"
                value={dob}
                onChangeText={edit((v) => setDob(formatDob(v)))}
                placeholder="DD / MM / YYYY"
                keyboardType="number-pad"
                autoComplete="birthdate-full"
                textContentType="birthdate"
                maxLength={14}
              />

              <FormSection title="2 · Where you live" />
              <LineField
                label="Permanent residence address"
                value={addr}
                onChangeText={edit(setAddr)}
                placeholder="Street, city, postcode"
                autoComplete="street-address"
                textContentType="fullStreetAddress"
              />
              <Text size={12} color={color.sub} style={{ marginTop: -8 }}>
                Not a PO box or an “care of” address.
              </Text>
              <LineField
                label="Country of residence"
                value={res}
                onChangeText={edit(setRes)}
                autoComplete="country"
                textContentType="countryName"
                autoCapitalize="words"
              />
              <TickRow
                checked={mail}
                onChange={setMail}
                accessibilityLabel="My mailing address is different"
              >
                My mailing address is different
              </TickRow>
              {mail ? (
                <LineField
                  label="Mailing address"
                  value={mailAddr}
                  onChangeText={edit(setMailAddr)}
                  textContentType="fullStreetAddress"
                />
              ) : null}

              <FormSection title="3 · Tax ID" />
              <MaskedField
                label="Tax ID in your country"
                what="tax ID"
                value={ftin}
                onChangeText={edit(setFtin)}
                placeholder="e.g. UK National Insurance or UTR number"
                autoCapitalize="characters"
              />
              <TickRow
                checked={noft}
                onChange={(v) => {
                  setNoft(v);
                  setErr("");
                }}
                accessibilityLabel="My country doesn’t require a tax ID for me"
              >
                My country doesn’t require a tax ID for me
              </TickRow>
              <MaskedField
                label="US tax ID, if you have one (optional)"
                what="US tax ID"
                value={ustin}
                onChangeText={edit((v) => setUstin(formatTin(v, "ssn")))}
                placeholder="SSN or ITIN"
                keyboardType="number-pad"
                maxLength={11}
              />

              <FormSection title="4 · Tax treaty (optional)" />
              <TickRow
                checked={treaty}
                onChange={setTreaty}
                accessibilityLabel="Claim tax treaty benefits for my country of residence"
              >
                Claim tax treaty benefits for my country of residence
              </TickRow>
              {treaty ? (
                <Text size={12} lineHeight={1.5} color={color.sub}>
                  We’ll use {res} as your treaty country. Ask a tax professional
                  if you’re not sure this applies to you.
                </Text>
              ) : null}

              <FormSection title="5 · Certification" />
              <Text size={13} lineHeight={1.55} color={color.body}>
                Under penalties of perjury, I certify that I’m the person this
                form is about, I’m not a US person, the information is true and
                complete, and I’ll tell POSECLIP within 30 days if anything
                changes. I understand POSECLIP may share this form with the IRS.
              </Text>
              <SignatureField
                value={sig}
                onChangeText={edit(setSig)}
                dateLine={`Date: ${today} · Valid until ${validUntil}`}
              />
              <TickRow
                checked={cap}
                onChange={(v) => {
                  setCap(v);
                  setErr("");
                }}
                accessibilityLabel="I certify that I have the capacity to sign for the person named on this form."
              >
                I certify that I have the capacity to sign for the person named
                on this form.
              </TickRow>
              <FormError message={err} />
            </View>
          )}
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {done ? (
          <Button
            title="Continue to cash out"
            href="/CashOut?tax=On%20file"
            style={{ height: 54, borderRadius: 27 }}
          />
        ) : (
          <Button
            title="Sign and submit"
            onPress={submit}
            style={{ height: 54, borderRadius: 27 }}
          />
        )}
      </BottomBar>
    </Screen>
  );
}
