// __mocks__/@expo/vector-icons.ts
import React from 'react';
import { Text } from 'react-native';

export const Ionicons = ({ name, testID }: { name: string; testID?: string }) =>
  React.createElement(Text, { testID: testID ?? `icon-${name}` }, name);
