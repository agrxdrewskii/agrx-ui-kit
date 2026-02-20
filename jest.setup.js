// jest.setup.js
// Polyfill __ExpoImportMetaRegistry so expo/src/winter/runtime.native.ts doesn't throw
// when jest-runtime lazy-evaluates the getter outside of a bundle context.
if (typeof globalThis.__ExpoImportMetaRegistry === 'undefined') {
  Object.defineProperty(globalThis, '__ExpoImportMetaRegistry', {
    configurable: true,
    get: () => ({ url: null }),
  });
}
