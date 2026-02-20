// __mocks__/react-native-safe-area-context.tsx
// Re-export the library's official jest mock as both default and named exports.
// The official mock.tsx only has a default export; components use named imports
// (useSafeAreaInsets, SafeAreaProvider, etc.) so we spread them as named too.

// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-assignment
const mock = require('react-native-safe-area-context/jest/mock');
// eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
const lib: Record<string, unknown> = mock?.default ?? mock;

module.exports = { ...lib, default: lib };
