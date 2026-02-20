import { useSafeAreaInsets } from 'react-native-safe-area-context';

test('probe safe area', () => {
  // eslint-disable-next-line no-console
  console.log('useSafeAreaInsets:', typeof useSafeAreaInsets);
  expect(true).toBe(true);
});
