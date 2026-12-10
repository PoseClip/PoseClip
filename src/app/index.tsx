import { Redirect } from 'expo-router';

/** Start 0: the splash. Returning members skip the capacity notice (handled in Splash). */
export default function Index() {
  return <Redirect href="/Splash" />;
}
