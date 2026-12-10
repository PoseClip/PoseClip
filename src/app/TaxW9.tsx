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
  SsnField,
  SignatureField,
  TickRow,
  ChoiceChips,
  DoneBanner,
  FormError,
  digitsOnly,
  lastFour,
  formatDay,
} from "@/components/wallet";

/**
 * Creator credit · Form W-9 (design/TaxW9.dc.html).
 * 1 · Name, 2 · federal tax classification (LLC adds "LLC taxed as"), 3 · address,
 * 4 · SSN or EIN (masked, Show/Hide), 5 · certification, backup-withholding box,
 * typed signature and e-sign consent. "Sign and submit" validates in the design's order,
 * then shows the submitted panel and "Continue to cash out" (→ CashOut). Back → TaxInfo.
 * Every value lives in local state only: nothing is stored, logged or sent. No search params.
 */
const CLASSES = [
  ["Individual / sole proprietor", "Individual / sole proprietor"],
  ["LLC", "LLC"],
  ["C corporation", "C corporation"],
  ["S corporation", "S corporation"],
  ["Partnership", "Partnership"],
  ["Trust / estate", "Trust / estate"],
] as const;
type Cls = (typeof CLASSES)[number][0];
const LLC_AS = [
  ["C", "C corp"],
  ["S", "S corp"],
  ["P", "Partnership"],
] as const;
const IDS = [
  ["ssn", "SSN"],
  ["ein", "EIN"],
] as const;

export default function TaxW9Screen() {
  const today = formatDay(new Date());
  const [name, setName] = useState("Noor Williams");
  const [biz, setBiz] = useState("");
  const [cls, setCls] = useState<Cls>("Individual / sole proprietor");
  const [llc, setLlc] = useState<"C" | "S" | "P">("S");
  const [a1, setA1] = useState("418 Halsey Street, Apt 3");
  const [city, setCity] = useState("Brooklyn");
  const [st, setSt] = useState("NY");
  const [zip, setZip] = useState("11216");
  const [idType, setIdType] = useState<"ssn" | "ein">("ssn");
  const [tin, setTin] = useState("");
  const [bw, setBw] = useState(false);
  const [sig, setSig] = useState("");
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  // Editing any field clears the error, as in the design.
  const edit = (set: (v: string) => void) => (v: string) => {
    set(v);
    setErr("");
  };
  const idName = idType === "ssn" ? "SSN" : "EIN";

  const submit = () => {
    const d = digitsOnly(tin);
    const e = !name.trim()
      ? "Add the name on your tax return."
      : !a1.trim() || !city.trim() || !zip.trim()
        ? "Add your full address."
        : d.length !== 9
          ? `Your ${idName} needs all 9 digits.`
          : sig.trim().toLowerCase() !== name.trim().toLowerCase()
            ? "Type your name exactly as in step 1 to sign."
            : !agree
              ? "Agree to sign electronically to continue."
              : "";
    if (e) {
      setErr(e);
      return;
    }
    // TODO(server): send the W-9 to the `tax-form-w9` Supabase edge function (TIN encrypted at rest, IRS TIN match there). Never log these values.
    setDone(true);
  };

  return (
    <Screen>
      <Header backHref="/TaxInfo" />
      <ScreenScroll form bottomBar={112}>
        <Rise>
          <FormHead
            eyebrow="Tax information · US"
            title="Form W-9"
            intro="Request for taxpayer identification number and certification. Fill in what’s on your tax return."
          />
          {done ? (
            <DoneBanner
              title="Form W-9 submitted"
              style={{ marginHorizontal: 16, marginBottom: 16 }}
            >
              {`Signed ${today} as ${name}. We’re checking your name and ${idName} •••• ${lastFour(tin)} with the IRS, which usually takes a day. You can cash out now.${bw ? " 24% backup withholding applies." : ""}`}
            </DoneBanner>
          ) : (
            <View style={{ gap: 14, paddingHorizontal: 16, paddingBottom: 16 }}>
              <FormSection title="1 · Name" />
              <LineField
                label="Name on your tax return"
                value={name}
                onChangeText={edit(setName)}
                placeholder="Noor Williams"
                autoComplete="name"
                textContentType="name"
                autoCapitalize="words"
              />
              <LineField
                label="Business name, if different (optional)"
                value={biz}
                onChangeText={edit(setBiz)}
                placeholder="Trade name or LLC"
                textContentType="organizationName"
                autoCapitalize="words"
              />

              <FormSection title="2 · Tax classification" />
              <ChoiceChips
                accessibilityLabel="Federal tax classification"
                options={CLASSES}
                value={cls}
                onChange={(c) => {
                  setCls(c);
                  setIdType(
                    c === "Individual / sole proprietor" ? "ssn" : "ein",
                  );
                  setTin("");
                }}
              />
              {cls === "LLC" ? (
                <ChoiceChips
                  accessibilityLabel="LLC taxed as"
                  lead="LLC taxed as"
                  options={LLC_AS}
                  value={llc}
                  onChange={setLlc}
                />
              ) : null}

              <FormSection title="3 · Address" />
              <LineField
                label="Street address"
                value={a1}
                onChangeText={edit(setA1)}
                placeholder="Street and apartment"
                autoComplete="street-address"
                textContentType="fullStreetAddress"
              />
              <View style={{ flexDirection: "row", gap: 12 }}>
                <LineField
                  containerStyle={{ flex: 1.4 }}
                  label="City"
                  value={city}
                  onChangeText={edit(setCity)}
                  autoComplete="postal-address-locality"
                  textContentType="addressCity"
                />
                <LineField
                  containerStyle={{ flex: 0.7 }}
                  label="State"
                  value={st}
                  onChangeText={edit((v) => setSt(v.toUpperCase().slice(0, 2)))}
                  placeholder="NY"
                  autoCapitalize="characters"
                  autoComplete="postal-address-region"
                  textContentType="addressState"
                />
                <LineField
                  containerStyle={{ flex: 1 }}
                  label="ZIP"
                  value={zip}
                  onChangeText={edit(setZip)}
                  keyboardType="number-pad"
                  autoComplete="postal-code"
                  textContentType="postalCode"
                  maxLength={10}
                />
              </View>

              <FormSection title="4 · Taxpayer ID" />
              <ChoiceChips
                accessibilityLabel="Tax ID type"
                options={IDS}
                value={idType}
                onChange={(v) => {
                  setIdType(v);
                  setTin("");
                }}
              />
              <SsnField kind={idType} value={tin} onChange={edit(setTin)} />

              <FormSection title="5 · Certification" />
              <View>
                <Text size={13} lineHeight={1.55} color={color.body}>
                  Under penalties of perjury, I certify that:
                </Text>
                {[
                  "The number shown is my correct taxpayer ID (or I’m waiting for one to be issued to me).",
                  "I’m not subject to backup withholding: I’m exempt, the IRS hasn’t told me I am, or the IRS has told me I no longer am.",
                  "I’m a US citizen or other US person.",
                  "Any FATCA code entered is correct (most people have none).",
                ].map((t, i) => (
                  <View
                    key={t}
                    style={{ flexDirection: "row", marginTop: i === 0 ? 6 : 0 }}
                  >
                    <Text
                      size={13}
                      lineHeight={1.55}
                      color={color.body}
                      style={{ width: 18 }}
                    >
                      {`${i + 1}.`}
                    </Text>
                    <Text
                      size={13}
                      lineHeight={1.55}
                      color={color.body}
                      style={{
                        flex: 1,
                        textDecorationLine:
                          i === 1 && bw ? "line-through" : "none",
                      }}
                    >
                      {t}
                    </Text>
                  </View>
                ))}
              </View>
              <TickRow
                checked={bw}
                onChange={setBw}
                accessibilityLabel="The IRS has told me I’m currently subject to backup withholding (this strikes out point 2)"
              >
                The IRS has told me I’m currently subject to backup withholding
                (this strikes out point 2)
              </TickRow>
              {bw ? (
                <Text size={12} color={color.oxblood}>
                  We’ll hold back 24% of each cash-out and send it to the IRS
                  until they tell us to stop.
                </Text>
              ) : null}
              <SignatureField
                value={sig}
                onChangeText={edit(setSig)}
                placeholder="Noor Williams"
                dateLine={`Date: ${today} · Signing electronically has the same effect as signing on paper.`}
              />
              <TickRow
                checked={agree}
                onChange={(v) => {
                  setAgree(v);
                  setErr("");
                }}
                accessibilityLabel="I agree to sign Form W-9 electronically."
              >
                I agree to sign Form W-9 electronically.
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
