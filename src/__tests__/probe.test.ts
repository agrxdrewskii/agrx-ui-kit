import Animated from 'react-native-reanimated';

test('probe animated', () => {
  // eslint-disable-next-line no-console
  console.log('Animated:', JSON.stringify(Object.keys(Animated || {})));
  // eslint-disable-next-line no-console
  console.log('View:', typeof (Animated as { View?: unknown })?.View);
  expect(true).toBe(true);
});
