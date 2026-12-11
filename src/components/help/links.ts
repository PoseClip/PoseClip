import { Linking } from 'react-native';
import * as WebBrowser from 'expo-web-browser';

/** POSECLIP LLC's contact details, exactly as the Contact and Terms designs print them. */
export const COMPANY = {
  name: 'POSECLIP LLC',
  parent: 'a Monexiom Holdings Inc. company',
  street: '618 East South Street, Suite 500',
  city: 'Orlando, FL 32801',
  phoneDisplay: '844-456-9624',
  phoneTel: '+18444569624',
  site: 'https://poseclip.com',
} as const;

/** `mailto:` through the phone's own mail app. */
export const mailTo = (address: string) => Linking.openURL(`mailto:${address}`).catch(() => {});

/** `tel:` through the phone's dialer. */
export const callPhone = (tel: string = COMPANY.phoneTel) => Linking.openURL(`tel:${tel}`).catch(() => {});

/** Links to poseclip.com open in the in-app browser (expo-web-browser). */
export const openWeb = (url: string) => WebBrowser.openBrowserAsync(url).catch(() => {});
