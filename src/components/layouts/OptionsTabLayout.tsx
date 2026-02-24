// src/components/layouts/OptionsTabLayout.tsx
// Tier 2 Layout — Options screen: stock header + Calls/Puts toggle + chain

import React, { memo, useState, useCallback } from 'react';
import { View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { OptionsChainLayout } from './OptionsChainLayout';
import type { OptionContract } from '../composites/OptionsChainRow';

export interface OptionsTabLayoutProps {
  symbol: string;
  companyName?: string;
  currentPrice: number;
  changeAmount?: number;
  changePercent: number;
  impliedVolatility?: number;     // e.g. 0.32 → "32%"
  volume?: number;
  strikes: number[];
  calls: Record<number, OptionContract>;
  puts: Record<number, OptionContract>;
  expirations: string[];
  onBack?: () => void;
}

function OptionsTabLayoutComponent({
  symbol,
  companyName,
  currentPrice,
  changeAmount,
  changePercent,
  impliedVolatility,
  volume,
  strikes,
  calls,
  puts,
  expirations,
  onBack,
}: OptionsTabLayoutProps): React.JSX.Element {
  const insets = useSafeAreaInsets();
  const { theme } = useUnistyles();

  const [selectedExpiration, setSelectedExpiration] = useState(expirations[0] ?? '');
  const [showGreeks, setShowGreeks] = useState(false);
  const [contractType, setContractType] = useState<'call' | 'put'>('call');
  const [selectedContract, setSelectedContract] = useState<OptionContract | undefined>(undefined);

  const handleBack = useCallback(() => { onBack?.(); }, [onBack]);
  const handleToggleGreeks = useCallback(() => { setShowGreeks((p) => !p); }, []);

  const handleExpirationChange = useCallback((exp: string) => {
    setSelectedExpiration(exp);
    setSelectedContract(undefined);
  }, []);

  const handleContractPress = useCallback((contract: OptionContract) => {
    setSelectedContract((prev) => prev?.id === contract.id ? undefined : contract);
  }, []);

  const handleTypeChange = useCallback((type: 'call' | 'put') => {
    setContractType(type);
    setSelectedContract(undefined);
  }, []);

  const isPositive = changePercent >= 0;
  const changeColor = isPositive ? theme.colors.gain : theme.colors.loss;
  const changeSign = isPositive ? '+' : '−';

  const formattedVolume = volume !== undefined
    ? volume >= 1_000_000
      ? `${(volume / 1_000_000).toFixed(1)}M`
      : volume >= 1_000
        ? `${(volume / 1_000).toFixed(0)}K`
        : String(volume)
    : null;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>

      {/* ── Navigation bar ── */}
      <View style={styles.navBar}>
        {onBack ? (
          <Pressable
            onPress={handleBack}
            style={styles.backBtn}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="chevron-back" size={22} color={theme.colors.label} />
          </Pressable>
        ) : (
          <View style={styles.navSpacer} />
        )}

        <Text variant="subhead" style={styles.navTitle}>Options</Text>

        {/* Greeks toggle */}
        <Pressable
          onPress={handleToggleGreeks}
          style={[
            styles.greeksBtn,
            showGreeks && {
              backgroundColor: theme.colors.accentTint,
              borderColor: theme.colors.accent,
            },
          ]}
          accessibilityLabel={showGreeks ? 'Hide Greeks' : 'Show Greeks'}
          accessibilityRole="button"
          accessibilityState={{ selected: showGreeks }}
        >
          <Text
            variant="caption1"
            style={{
              ...theme.typography.caption1SemiBold,
              color: showGreeks ? theme.colors.accent : theme.colors.secondaryLabel,
            }}
          >
            Greeks
          </Text>
        </Pressable>
      </View>

      {/* ── Stock identity + price block ── */}
      <View style={styles.priceBlock}>
        <View style={styles.priceLeft}>
          <Text variant="largeTitle" style={styles.priceValue}>
            {currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Text>
          <View style={styles.changeRow}>
            <Text
              variant="subhead"
              style={{ fontFamily: theme.fontFamily.mono, color: changeColor }}
            >
              {changeSign}
              {changeAmount !== undefined
                ? `${Math.abs(changeAmount).toFixed(2)}`
                : `${Math.abs(changePercent).toFixed(2)}%`}
            </Text>
            {changeAmount !== undefined && (
              <Text
                variant="subhead"
                style={{ fontFamily: theme.fontFamily.mono, color: changeColor }}
              >
                {'  '}({changeSign}{Math.abs(changePercent).toFixed(2)}%)
              </Text>
            )}
          </View>
          {companyName ? (
            <Text variant="caption1" style={styles.companyName}>{companyName}</Text>
          ) : null}
        </View>

        {/* Symbol badge */}
        <View style={styles.symbolBadge}>
          <Text variant="headline" style={styles.symbolText}>{symbol}</Text>
        </View>
      </View>

      {/* ── Key stats row: IV, Volume ── */}
      {(impliedVolatility !== undefined || formattedVolume !== null) && (
        <View style={styles.statsRow}>
          {impliedVolatility !== undefined && (
            <View style={styles.statItem}>
              <Text variant="caption2" style={styles.statLabel}>IV</Text>
              <Text variant="caption1" style={styles.statValue}>
                {(impliedVolatility * 100).toFixed(1)}%
              </Text>
            </View>
          )}
          {impliedVolatility !== undefined && formattedVolume !== null && (
            <View style={styles.statDivider} />
          )}
          {formattedVolume !== null && (
            <View style={styles.statItem}>
              <Text variant="caption2" style={styles.statLabel}>Vol</Text>
              <Text variant="caption1" style={styles.statValue}>{formattedVolume}</Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.sectionDivider} />

      {/* ── Calls / Puts segmented control ── */}
      <View style={styles.segmentWrap}>
        <View style={styles.segmentTrack}>
          <Pressable
            style={[
              styles.segmentBtn,
              contractType === 'call' && styles.segmentBtnActiveCall,
            ]}
            onPress={() => handleTypeChange('call')}
            accessibilityRole="button"
            accessibilityLabel="Calls"
            accessibilityState={{ selected: contractType === 'call' }}
          >
            <Text
              variant="subhead"
              style={{
                ...theme.typography.subheadSemiBold,
                color: contractType === 'call' ? theme.colors.gain : theme.colors.secondaryLabel,
              }}
            >
              Calls
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.segmentBtn,
              contractType === 'put' && styles.segmentBtnActivePut,
            ]}
            onPress={() => handleTypeChange('put')}
            accessibilityRole="button"
            accessibilityLabel="Puts"
            accessibilityState={{ selected: contractType === 'put' }}
          >
            <Text
              variant="subhead"
              style={{
                ...theme.typography.subheadSemiBold,
                color: contractType === 'put' ? theme.colors.loss : theme.colors.secondaryLabel,
              }}
            >
              Puts
            </Text>
          </Pressable>
        </View>
      </View>

      {/* ── Chain ── */}
      <OptionsChainLayout
        symbol={symbol}
        currentPrice={currentPrice}
        strikes={strikes}
        calls={calls}
        puts={puts}
        expirations={expirations}
        selectedExpiration={selectedExpiration}
        showGreeks={showGreeks}
        contractType={contractType}
        onExpirationChange={handleExpirationChange}
        onContractPress={handleContractPress}
        selectedContract={selectedContract}
      />
    </View>
  );
}

OptionsTabLayoutComponent.displayName = 'OptionsTabLayout';
export const OptionsTabLayout = memo(OptionsTabLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  // Nav bar
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p2,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.full,
  },
  navSpacer: {
    width: 36,
  },
  navTitle: {
    flex: 1,
    textAlign: 'center',
    color: theme.colors.secondaryLabel,
    ...theme.typography.subheadSemiBold,
  },
  greeksBtn: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.full,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },

  // Price block
  priceBlock: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.screenPx,
    paddingTop: theme.spacing.p3,
    paddingBottom: theme.spacing.p3,
  },
  priceLeft: {
    gap: theme.spacing.p1,
  },
  priceValue: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companyName: {
    color: theme.colors.tertiaryLabel,
    marginTop: theme.spacing.p1,
  },
  symbolBadge: {
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.sm,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    alignSelf: 'flex-start',
    marginTop: theme.spacing.p1,
  },
  symbolText: {
    color: theme.colors.label,
    ...theme.typography.headlineSemiBold,
    letterSpacing: 0.5,
  },

  // Stats row
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.screenPx,
    paddingBottom: theme.spacing.p3,
    gap: theme.spacing.p4,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  statLabel: {
    color: theme.colors.tertiaryLabel,
    ...theme.typography.caption2,
  },
  statValue: {
    color: theme.colors.label,
    ...theme.typography.caption1SemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  statDivider: {
    width: 1,
    height: 12,
    backgroundColor: theme.colors.separator,
  },

  sectionDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.separatorBold,
  },

  // Calls / Puts segment
  segmentWrap: {
    paddingHorizontal: theme.spacing.screenPx,
    paddingVertical: theme.spacing.p3,
  },
  segmentTrack: {
    flexDirection: 'row',
    backgroundColor: theme.colors.secondaryBackground,
    borderRadius: theme.radii.sm,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    overflow: 'hidden',
  },
  segmentBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.p2,
  },
  segmentBtnActiveCall: {
    backgroundColor: theme.colors.gainSoft,
  },
  segmentBtnActivePut: {
    backgroundColor: theme.colors.lossSoft,
  },
}));
