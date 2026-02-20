// jest.setup.js
// Polyfill globals that expo/src/winter/runtime.native.ts installs lazily.
// Without this, jest-runtime throws "import outside test scope" when any
// lazy getter fires inside node_modules that haven't been transformed.

// __ExpoImportMetaRegistry (import.meta polyfill)
if (typeof globalThis.__ExpoImportMetaRegistry === 'undefined') {
  Object.defineProperty(globalThis, '__ExpoImportMetaRegistry', {
    configurable: true,
    get: () => ({ url: null }),
  });
}

// structuredClone — available natively in Node 17+; polyfill for older envs
if (typeof globalThis.structuredClone === 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  globalThis.structuredClone = require('@ungap/structured-clone').default;
}
