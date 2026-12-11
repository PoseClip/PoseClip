import React, { useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, ScreenScroll, Header, ScreenTitle, Section, Row, Button } from '@/ui';
import { Rise } from '@/motion';
import { Text } from '@/theme/Text';
import { color } from '@/theme/tokens';
import { session, useSession } from '@/state/session';
import { SwitchRow, LinkRow } from '@/components/settings';

/**
 * Settings (design/Settings.dc.html).
 * Account, privacy and safety, notifications, shopping, selling and support rows,
 * each linking where the design says; four switches (private lookbook, drops, messages, heat);
 * Log out resets the session and returns to Welcome. No search params.
 * The "Seller plan & billing" value reads the session plan (the design's sample shows Pro).
 */
export default function SettingsScreen() {
  const router = useRouter();
  const plan = useSession((s) => s.plan);
  const [priv, setPriv] = useState(false);
  const [drops, setDrops] = useState(true);
  const [msgs, setMsgs] = useState(true);
  const [heat, setHeat] = useState(false);

  const logOut = () => {
    session.reset();
    router.replace('/Welcome');
  };

  return (
    <Screen>
      <Header backHref="/Profile" />
      <ScreenScroll>
        <Rise>
          <ScreenTitle title="Settings" />
          <Section title="Account">
            <Row title="Your fit · height, size, fit" href="/FitProfile" />
            <Row title="Fit sharing with brands · off until you turn it on" href="/FitPassport" />
            <Row title="Edit profile" href="/EditProfile" />
            <Row title="Sign-in & security" value="Passkey, Face ID" href="/SecuritySettings" />
            <Row title="Email" value="noor@studio.co" onPress={() => router.navigate('/Settings')} />
          </Section>
          <Section title="Privacy and safety">
            <SwitchRow title="Private lookbook" detail="Only followers see your looks" value={priv} onValueChange={setPriv} />
            <Row title="Who can message you" value="Everyone" href="/MessagePrivacy" />
            <Row title="Blocked and muted" value="2" href="/BlockedAccounts" />
            <Row title="Account status" href="/AccountStatus" />
            <Row title="Follow requests" href="/FollowRequests" />
            <Row title="Reports you’ve made" href="/Report" />
          </Section>
          <Section title="Notifications">
            <SwitchRow title="Drops and releases" detail="Pieces and brands you follow" value={drops} onValueChange={setDrops} />
            <SwitchRow title="Messages" value={msgs} onValueChange={setMsgs} />
            <SwitchRow title="Heat, comments and follows" value={heat} onValueChange={setHeat} />
            <Row title="All notification settings" href="/AlertSettings" />
          </Section>
          <Section title="Shopping">
            <Row title="Orders" value="1 active" href="/Orders" />
            <Row title="Addresses" href="/Wallet" />
            <Row title="Payment methods" value="Card • 4821" href="/Wallet" />
          </Section>
          <Section title="Selling">
            <Row title="Creator credit" value="$620" href="/CreatorEarnings" />
            <Row title="Tax information" value="Needed" href="/TaxInfo" />
            <Row title="Sell on POSECLIP" href="/SellerSetup" />
            <Row title="Seller hub" href="/Sellers" />
            <Row title="Payouts" value="Fridays" href="/Payouts" />
            <Row title="Seller plan & billing" value={plan} href="/ProBilling" />
            <Row title="Insider for shoppers" value="Coming later" href="/Insider" />
          </Section>
          <Section title="Support">
            <Row title="Help center" href="/Help" />
            <Row title="Terms and conditions" href="/Terms" />
            <Row title="Privacy choices" href="/PrivacyChoices" />
            <Row title="Privacy policy" href="/PrivacyPolicy" />
            <Row title="Download your data" href="/DataExport" />
            <Row title="Community guidelines" href="/CommunityGuidelines" />
          </Section>
          <View style={{ paddingTop: 22, paddingHorizontal: 16, paddingBottom: 32, gap: 10 }}>
            <Button title="Log out" variant="outline" onPress={logOut} />
            <LinkRow title="Delete account" href="/DeleteAccount" destructive />
            <Text size={11} color={color.sub} align="center">
              POSECLIP 1.0.0
            </Text>
          </View>
        </Rise>
      </ScreenScroll>
    </Screen>
  );
}
