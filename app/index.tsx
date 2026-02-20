// app/index.tsx
// Redirect to the main tabs on app launch
import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/(tabs)" />;
}
