// src/components/primitives/Qrcode.tsx
// Tier 0 Primitive - QR code display component

import { memo } from 'react';
import { View, Image, type ViewStyle } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

export interface QrcodeProps {
  children?: React.ReactNode;
  style?: ViewStyle;
  value?: string;
  size?: number;
}

export const Qrcode = memo(function Qrcode({ children, style, value, size = 200 }: QrcodeProps): React.JSX.Element {
  return (
    <View style={[styles.container, style]}>
      {value ? (
        <Image
          source={{ uri: `https://api.qrserver.com/v1/create-qr-code/?size=${size}&data=${encodeURIComponent(value)}` }}
          style={{ width: size, height: size }}
        />
      ) : (
        children
      )}
    </View>
  );
});
Qrcode.displayName = 'Qrcode';

const styles = StyleSheet.create((theme) => ({
  container: {
    alignSelf: 'center',
    padding: theme.spacing.p3,
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.md,
    overflow: 'hidden',
  },
}));
