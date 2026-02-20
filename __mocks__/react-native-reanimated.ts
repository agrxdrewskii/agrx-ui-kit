// __mocks__/react-native-reanimated.ts
// Reanimated official mock + patch Animated.* components it omits.

// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-assignment
const Reanimated = require('react-native-reanimated/mock');

// The official mock exports hooks/utils but leaves Animated.View etc. undefined.
// Patch them with real RN Animated components so components using Animated.View render.
// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-assignment
const { Animated } = require('react-native');

// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
Reanimated.default = {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
  ...Reanimated.default,
  View: Animated.View,
  Text: Animated.Text,
  ScrollView: Animated.ScrollView,
  FlatList: Animated.FlatList,
  Image: Animated.Image,
  // createAnimatedComponent wraps a component for animation support
  createAnimatedComponent: (component: unknown) => component,
};

// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
module.exports = { ...Reanimated, default: Reanimated.default };
