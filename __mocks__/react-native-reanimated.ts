// __mocks__/react-native-reanimated.ts
// Reanimated provides an official mock. Re-export it so jest.config.js
// moduleNameMapper can point tests here without touching node_modules directly.

// eslint-disable-next-line @typescript-eslint/no-require-imports, @typescript-eslint/no-unsafe-assignment
const Reanimated = require('react-native-reanimated/mock');
// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
Reanimated.default = Reanimated;
// eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
module.exports = Reanimated;
