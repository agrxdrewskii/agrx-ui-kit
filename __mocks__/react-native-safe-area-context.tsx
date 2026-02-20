// __mocks__/react-native-safe-area-context.tsx
// Provide named + default exports for all hooks/components that tests need.
// Avoids depending on the library's own jest mock which tries to call requireActual
// and may fail in some test environments.

import React from 'react';

const INSETS = { top: 0, right: 0, bottom: 0, left: 0 };
const FRAME = { x: 0, y: 0, width: 390, height: 844 };

function SafeAreaProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function SafeAreaView({ children, style }: { children?: React.ReactNode; style?: object }) {
  return <>{children}</>;
}

const useSafeAreaInsets = jest.fn(() => INSETS);
const useSafeAreaFrame = jest.fn(() => FRAME);

const initialWindowMetrics = { frame: FRAME, insets: INSETS };

// Provide SafeAreaInsetsContext as a simple context so useContext won't throw
const SafeAreaInsetsContext = React.createContext(INSETS);
const SafeAreaFrameContext = React.createContext(FRAME);

module.exports = {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
  useSafeAreaFrame,
  initialWindowMetrics,
  SafeAreaInsetsContext,
  SafeAreaFrameContext,
  default: {
    SafeAreaProvider,
    SafeAreaView,
    useSafeAreaInsets,
    useSafeAreaFrame,
    initialWindowMetrics,
    SafeAreaInsetsContext,
    SafeAreaFrameContext,
  },
};
