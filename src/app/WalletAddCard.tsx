import React, { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Screen, ScreenScroll, Header, BottomBar, Button } from "@/ui";
import { Rise } from "@/motion";
import { Label, Text } from "@/theme/Text";
import { color } from "@/theme/tokens";
import {
  FormHead,
  LineField,
  DefaultSwitch,
  DoneBanner,
  FormError,
  cardBrand,
  brandName,
  formatCardNumber,
  formatExpiry,
  expiryState,
  digitsOnly,
  lastFour,
} from "@/components/wallet";

/**
 * Wallet · Add a card (design/WalletAddCard.dc.html).
 * Card number grouped as typed with the brand shown from the first digits (display only),
 * expiry MM / YY, security code (masked), name, billing ZIP, "Make this my default".
 * "Save card" validates as the design does, then shows the added line and
 * "Back to Wallet" (→ Wallet). Back → Wallet. No search params.
 * In production these are Stripe's secure fields; here nothing leaves local state.
 */
export default function WalletAddCardScreen() {
  const router = useRouter();
  const [num, setNum] = useState("");
  const [exp, setExp] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("Noor Williams");
  const [zip, setZip] = useState("");
  const [def, setDef] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  const brand = cardBrand(num);
  const cvcLen = brand === "AMEX" ? 4 : 3;
  const edit = (set: (v: string) => void) => (v: string) => {
    set(v);
    setErr("");
  };

  const save = () => {
    const d = digitsOnly(num);
    const ex = expiryState(exp);
    const e =
      d.length < 15
        ? "Check the card number."
        : ex === "format"
          ? "Use MM / YY for the expiry."
          : ex === "expired"
            ? "This card has expired."
            : digitsOnly(cvc).length < 3
              ? "Add the 3 or 4 digit code."
              : !zip.trim()
                ? "Add your billing ZIP or postcode."
                : "";
    if (e) {
      setErr(e);
      return;
    }
    // TODO(server): tokenize with Stripe's card element and attach via the `wallet-add-card` Supabase edge function. Never store or log card details.
    setDone(true);
  };

  return (
    <Screen>
      <Header backHref="/Wallet" />
      <ScreenScroll form bottomBar={112}>
        <Rise>
          <FormHead eyebrow="Wallet" title="Add a card" />
          {done ? (
            <DoneBanner
              style={{
                marginHorizontal: 16,
                marginBottom: 14,
                paddingVertical: 14,
              }}
            >{`${brandName(brand)} •• ${lastFour(num)} added${def ? " and set as your default." : "."}`}</DoneBanner>
          ) : null}
          <View style={{ gap: 16, paddingHorizontal: 16 }}>
            <LineField
              label="Card number"
              value={num}
              onChangeText={edit((v) => setNum(formatCardNumber(v)))}
              placeholder="1234 1234 1234 1234"
              keyboardType="number-pad"
              autoComplete="cc-number"
              textContentType="creditCardNumber"
              contextMenuHidden
              maxLength={19}
              right={
                <Label
                  color={color.sub}
                  style={{ paddingBottom: 10 }}
                  accessibilityLiveRegion="polite"
                  accessibilityLabel={
                    brand ? `Card brand: ${brandName(brand)}` : undefined
                  }
                >
                  {brand}
                </Label>
              }
            />
            <View style={{ flexDirection: "row", gap: 16 }}>
              <LineField
                containerStyle={{ flex: 1 }}
                label="Expiry"
                value={exp}
                onChangeText={edit((v) => setExp(formatExpiry(v)))}
                placeholder="MM / YY"
                keyboardType="number-pad"
                autoComplete="cc-exp"
                textContentType="creditCardExpiration"
                maxLength={7}
              />
              <LineField
                containerStyle={{ flex: 1 }}
                label="Security code"
                value={cvc}
                onChangeText={edit((v) =>
                  setCvc(digitsOnly(v).slice(0, cvcLen)),
                )}
                placeholder="CVC"
                keyboardType="number-pad"
                secureTextEntry
                autoComplete="cc-csc"
                textContentType="creditCardSecurityCode"
                contextMenuHidden
                maxLength={4}
              />
            </View>
            <LineField
              label="Name on card"
              value={name}
              onChangeText={edit(setName)}
              placeholder="Noor Williams"
              autoComplete="cc-name"
              textContentType="creditCardName"
              autoCapitalize="words"
            />
            <LineField
              label="Billing ZIP or postcode"
              value={zip}
              onChangeText={edit(setZip)}
              placeholder="11216"
              autoComplete="postal-code"
              textContentType="postalCode"
              autoCapitalize="characters"
            />
            <DefaultSwitch
              title="Make this my default"
              value={def}
              onValueChange={setDef}
            />
            <FormError message={err} />
          </View>
          <Text
            size={12}
            lineHeight={1.5}
            color={color.sub}
            style={{ marginTop: 4, marginHorizontal: 16, marginBottom: 16 }}
          >
            In the app these are Stripe’s secure card fields: the number goes
            straight to Stripe and POSECLIP never stores it.
          </Text>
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
            title="Save card"
            onPress={save}
            style={{ height: 54, borderRadius: 27 }}
          />
        )}
      </BottomBar>
    </Screen>
  );
}
