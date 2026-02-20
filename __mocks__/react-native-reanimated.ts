// __mocks__/react-native-reanimated.ts
// Reanimated comes with its own mock but we need explicit re-export to satisfy moduleNameMapper

export * from 'react-native-reanimated/mock';

// Ensure useSharedValue + useAnimatedStyle used in usePress are callable in jsdom
import Reanimated from 'react-native-reanimated/mock';
export default Reanimated;
