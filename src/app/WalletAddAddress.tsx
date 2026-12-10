import React, { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen, ScreenScroll, Header, BottomBar, Button } from "@/ui";
import { Rise } from "@/motion";
import {
  FormHead,
  LineField,
  ChoiceChips,
  ChooserField,
  ChooserSheet,
  DefaultSwitch,
  DoneBanner,
  FormError,
  US_STATES,
  ADDRESS_COUNTRIES,
} from "@/components/wallet";

/**
 * Wallet · Add an address (design/WalletAddAddress.dc.html).
 * Label (Home / Work / Other), full name, street, apartment, city, state, ZIP, country,
 * phone for the courier and "Use as my default address". In the United States the state is
 * picked from a chooser sheet (elsewhere it's a free-text region); the design's country
 * select is a chooser sheet too. "Save address" checks name, street, city and ZIP, then
 * shows the saved line and "Back to Wallet" (→ Wallet). Back → Wallet. No search params.
 * Nothing leaves local state.
 */
const LABELS = [
  ["Home", "Home"],
  ["Work", "Work"],
  ["Other", "Other"],
] as const;
type AddrLabel = (typeof LABELS)[number][0];

export default function WalletAddAddressScreen() {
  const router = useRouter();
  const [label, setLabel] = useState<AddrLabel>("Home");
  const [name, setName] = useState("Noor Williams");
  const [a1, setA1] = useState("");
  const [a2, setA2] = useState("");
  const [city, setCity] = useState("");
  const [st, setSt] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState<string>("United States");
  const [phone, setPhone] = useState("");
  const [def, setDef] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const [picker, setPicker] = useState<"state" | "country" | null>(null);

  const us = country === "United States";
  const edit = (set: (v: string) => void) => (v: string) => {
    set(v);
    setErr("");
  };

  const save = () => {
    const miss = (
      [
        [name, "your name"],
        [a1, "the street address"],
        [city, "the city"],
        [zip, "the ZIP"],
      ] as const
    ).find(([v]) => !v.trim());
    if (miss) {
      setErr(`Add ${miss[1]}.`);
      return;
    }
    // TODO(server): save via the `wallet-add-address` Supabase edge function. Never log addresses or phone numbers.
    setDone(true);
  };

  return (
    <Screen>
      <Header backHref="/Wallet" />
      <ScreenScroll form bottomBar={112}>
        <Rise>
          <FormHead eyebrow="Wallet" title="Add an address" />
          {done ? (
            <DoneBanner
              style={{
                marginHorizontal: 16,
                marginBottom: 14,
                paddingVertical: 14,
              }}
            >{`${label} address saved: ${a1}, ${city}.${def ? " It’s now your default." : ""}`}</DoneBanner>
          ) : null}
          <View style={{ gap: 16, paddingHorizontal: 16 }}>
            <ChoiceChips
              accessibilityLabel="Label"
              options={LABELS}
              value={label}
              onChange={setLabel}
            />
            <LineField
              label="Full name"
              value={name}
              onChangeText={edit(setName)}
              placeholder="Noor Williams"
              autoComplete="name"
              textContentType="name"
              autoCapitalize="words"
            />
            <LineField
              label="Street address"
              value={a1}
              onChangeText={edit(setA1)}
              placeholder="Street and number"
              autoComplete="address-line1"
              textContentType="streetAddressLine1"
            />
            <LineField
              label="Apartment, suite, floor (optional)"
              value={a2}
              onChangeText={edit(setA2)}
              autoComplete="address-line2"
              textContentType="streetAddressLine2"
            />
            <View style={{ flexDirection: "row", gap: 12 }}>
              <LineField
                containerStyle={{ flex: 1.4 }}
                label="City"
                value={city}
                onChangeText={edit(setCity)}
                placeholder="Brooklyn"
                autoComplete="postal-address-locality"
                textContentType="addressCity"
                autoCapitalize="words"
              />
              <View style={{ flex: 0.8 }}>
                {us ? (
                  <ChooserField
                    label="State"
                    value={st}
                    placeholder="NY"
                    onPress={() => setPicker("state")}
                  />
                ) : (
                  <LineField
                    label="State"
                    value={st}
                    onChangeText={edit(setSt)}
                    placeholder="NY"
                    autoComplete="postal-address-region"
                    textContentType="addressState"
                  />
                )}
              </View>
              <LineField
                containerStyle={{ flex: 1 }}
                label="ZIP"
                value={zip}
                onChangeText={edit(setZip)}
                placeholder="11216"
                keyboardType={us ? "number-pad" : "default"}
                autoComplete="postal-code"
                textContentType="postalCode"
                autoCapitalize="characters"
              />
            </View>
            <ChooserField
              label="Country"
              value={country}
              onPress={() => setPicker("country")}
            />
            <LineField
              label="Phone, for the courier"
              value={phone}
              onChangeText={edit(setPhone)}
              placeholder="(555) 000 0000"
              keyboardType="phone-pad"
              autoComplete="tel"
              textContentType="telephoneNumber"
            />
            <DefaultSwitch
              title="Use as my default address"
              value={def}
              onValueChange={setDef}
            />
            <FormError message={err} />
          </View>
        </Rise>
      </ScreenScroll>
      <BottomBar style={{ paddingHorizontal: 16 }}>
        {done ? (
          <Button
            title="Back to Wallet"
            variant="outline"
            onPress={() =>
              router.canGoBack() ? router.back() : router.replace("/Wallet")
            }
          />
        ) : (
          <Button
            title="Save address"
            onPress={save}
            style={{ height: 54, borderRadius: 27 }}
          />
        )}
      </BottomBar>
      <ChooserSheet
        visible={picker === "state"}
        title="State"
        options={US_STATES.map(([code, n]) => ({
          value: code,
          label: n,
          meta: code,
        }))}
        value={st}
        onPick={edit(setSt)}
        onClose={() => setPicker(null)}
      />
      <ChooserSheet
        visible={picker === "country"}
        title="Country"
        options={ADDRESS_COUNTRIES.map((c) => ({ value: c, label: c }))}
        value={country}
        onPick={(c) => {
          if ((c === "United States") !== us) setSt("");
          setCountry(c);
          setErr("");
        }}
        onClose={() => setPicker(null)}
      />
    </Screen>
  );
}
