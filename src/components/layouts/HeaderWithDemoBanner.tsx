// src/components/layouts/HeaderWithDemoBanner.tsx
// Tier 2 Layout - Header with prominent demo mode banner

import { memo } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';
import { Text } from '../primitives';
import { GlassCard } from '../primitives/GlassCard';
import { useUnistyles } from 'react-native-unistyles';

export interface HeaderWithDemoBannerProps {
  title: string;
  subtitle?: string;
}

function HeaderWithDemoBannerComponent({
  title,
  subtitle,
}: HeaderWithDemoBannerProps): React.JSX.Element {
  useUnistyles();

  return (
    <View style={styles.container}>
      {/* Demo Mode Banner */}
      <View style={styles.bannerContainer}>
        <View style={styles.banner}>
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerContent}>
            <Text variant="caption1" style={styles.bannerText}>
              ⚠️
            </Text>
            <Text variant="headline" style={styles.bannerLabel}>
              DEMO MODE
            </Text>
          </View>
        </View>
      </View>

      {/* Header Card */}
      <GlassCard style={styles.headerCard}>
        <View style={styles.header}>
          <Text variant="title3">
            {title}
          </Text>
          {subtitle && (
            <Text variant="caption1" style={styles.headerSubtitle}>
              {subtitle}
            </Text>
          )}
        </View>
      </GlassCard>
    </View>
  );
}

HeaderWithDemoBannerComponent.displayName = 'HeaderWithDemoBanner';
export const HeaderWithDemoBanner = memo(HeaderWithDemoBannerComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  bannerContainer: {
    paddingHorizontal: theme.spacing.p4,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p3,
    backgroundColor: theme.colors.warn,
    overflow: 'hidden',
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.warn,
    gap: theme.spacing.p2,
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.warnSoft,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
  },
  bannerText: {
    ...theme.typography.title3,
  },
  bannerLabel: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  headerCard: {
    padding: theme.spacing.p3,
  },
  header: {
    alignItems: 'center',
  },
  headerSubtitle: {
    ...theme.typography.caption1,
    color: theme.colors.secondaryLabel,
    marginTop: theme.spacing.p1,
  },
}));
