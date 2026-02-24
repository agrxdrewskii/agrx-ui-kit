// src/components/layouts/OptionsChainLayout.tsx
// Tier 2 Layout — ExpirationPicker + single-side options chain + detail panel

import React, { memo, useCallback } from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives';
import { ExpirationPicker } from '../composites/ExpirationPicker';
import { OptionsChain } from '../composites/OptionsChain';
import { PayoffDiagram } from '../charts/composites/PayoffDiagram';
import { GreeksDisplay } from '../composites/GreeksDisplay';
import type { OptionContract } from '../composites/OptionsChainRow';

export interface OptionsChainLayoutProps {
  symbol: string;
  currentPrice: number;
  strikes: number[];
  calls: Record<number, OptionContract>;
  puts: Record<number, OptionContract>;
  expirations: string[];
  selectedExpiration: string;
  showGreeks: boolean;
  contractType: 'call' | 'put';
  onExpirationChange: (exp: string) => void;
  onContractPress: (contract: OptionContract) => void;
  selectedContract?: OptionContract;
}

const STRIKE_COL_WIDTH = 68;

function OptionsChainLayoutComponent({
  currentPrice,
  strikes,
  calls,
  puts,
  expirations,
  selectedExpiration,
  showGreeks,
  contractType,
  onExpirationChange,
  onContractPress,
  selectedContract,
}: OptionsChainLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();

  const handleExpirationChange = useCallback((exp: string) => { onExpirationChange(exp); }, [onExpirationChange]);
  const handleContractPress = useCallback((c: OptionContract) => { onContractPress(c); }, [onContractPress]);

  const isCall = contractType === 'call';
  const isSelectedCall = selectedContract?.type === 'call';
  const contracts = isCall ? calls : puts;

  // Contract detail derived values
  const breakeven = selectedContract
    ? isSelectedCall
      ? selectedContract.strike + selectedContract.ask
      : selectedContract.strike - selectedContract.ask
    : null;

  // Rough chance of profit from delta (calls: 1 - delta, puts: delta abs)
  const chanceOfProfit = selectedContract
    ? isSelectedCall
      ? Math.round((1 - Math.abs(selectedContract.greeks.delta)) * 100)
      : Math.round(Math.abs(selectedContract.greeks.delta) * 100)
    : null;

  const maxProfit = selectedContract
    ? isSelectedCall ? '∞' : `$${(selectedContract.strike - selectedContract.ask).toFixed(2)}`
    : null;

  const maxLoss = selectedContract
    ? `$${(selectedContract.ask * 100).toFixed(2)}`
    : null;

  return (
    <View style={styles.container}>

      {/* ── Expiration picker ── */}
      <ExpirationPicker
        expirations={expirations}
        selected={selectedExpiration}
        onSelect={handleExpirationChange}
      />

      {/* ── Column headers ── */}
      <View style={styles.colHeaders}>
        {/* Strike col */}
        <View style={styles.strikeCol}>
          <Text variant="caption2" style={styles.colHeaderLabel}>STRIKE</Text>
        </View>
        {/* Mark (center-primary) */}
        <View style={styles.dataCol}>
          <Text variant="caption2" style={styles.colHeaderLabel}>MARK</Text>
        </View>
        {/* Bid */}
        <View style={styles.dataCol}>
          <Text variant="caption2" style={styles.colHeaderLabel}>BID</Text>
        </View>
        {/* Ask */}
        <View style={styles.dataCol}>
          <Text variant="caption2" style={styles.colHeaderLabel}>ASK</Text>
        </View>
        {/* IV */}
        <View style={styles.dataColNarrow}>
          <Text variant="caption2" style={styles.colHeaderLabel}>IV%</Text>
        </View>
      </View>
      <View style={styles.headerDivider} />

      {/* ── Chain ── */}
      <View style={styles.chainWrap}>
        <OptionsChain
          strikes={strikes}
          calls={calls}
          puts={puts}
          showGreeks={showGreeks}
          contractType={contractType}
          onContractPress={handleContractPress}
          currentPrice={currentPrice}
          selectedContractId={selectedContract?.id}
        />
      </View>

      {/* ── Selected contract detail panel ── */}
      {selectedContract && (
        <View style={styles.detailPanel}>
          {/* Panel header row */}
          <View style={styles.panelHeader}>
            <View style={[
              styles.typeBadge,
              { backgroundColor: isSelectedCall ? theme.colors.gainSoft : theme.colors.lossSoft },
            ]}>
              <Text
                variant="caption1"
                style={{
                  ...theme.typography.caption1SemiBold,
                  color: isSelectedCall ? theme.colors.gain : theme.colors.loss,
                  letterSpacing: 0.4,
                }}
              >
                {selectedContract.type.toUpperCase()}
              </Text>
            </View>
            <Text variant="headline" style={styles.panelStrike}>
              ${selectedContract.strike.toFixed(0)}
            </Text>
            <Text variant="caption1" style={styles.panelExpiry}>
              {new Date(selectedContract.expirationDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </Text>
            {/* Mark price */}
            <View style={styles.panelMarkWrap}>
              <Text variant="caption2" style={styles.panelMetaLabel}>Mark</Text>
              <Text variant="subhead" style={styles.panelMarkValue}>
                ${((selectedContract.bid + selectedContract.ask) / 2).toFixed(2)}
              </Text>
            </View>
            {/* Dismiss */}
            <Pressable
              onPress={() => onContractPress(selectedContract)}
              style={styles.dismissBtn}
              accessibilityRole="button"
              accessibilityLabel="Dismiss contract detail"
            >
              <Ionicons name="close" size={18} color={theme.colors.tertiaryLabel} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.panelScroll}
          >
            {/* Key stats 2×2 grid */}
            <View style={styles.statsGrid}>
              <View style={styles.statCell}>
                <Text variant="caption2" style={styles.statCellLabel}>Break-even</Text>
                <Text variant="subhead" style={styles.statCellValue}>
                  {breakeven !== null ? `$${breakeven.toFixed(2)}` : '—'}
                </Text>
              </View>
              <View style={[styles.statCell, styles.statCellRight]}>
                <Text variant="caption2" style={styles.statCellLabel}>Chance of Profit</Text>
                <Text variant="subhead" style={styles.statCellValue}>
                  {chanceOfProfit !== null ? `~${chanceOfProfit}%` : '—'}
                </Text>
              </View>
              <View style={[styles.statCell, styles.statCellBottom]}>
                <Text variant="caption2" style={styles.statCellLabel}>Max Profit</Text>
                <Text
                  variant="subhead"
                  style={{ ...styles.statCellValue, color: theme.colors.gain }}
                >
                  {maxProfit ?? '—'}
                </Text>
              </View>
              <View style={[styles.statCell, styles.statCellRight, styles.statCellBottom]}>
                <Text variant="caption2" style={styles.statCellLabel}>Max Loss</Text>
                <Text
                  variant="subhead"
                  style={{ ...styles.statCellValue, color: theme.colors.loss }}
                >
                  {maxLoss ?? '—'}
                </Text>
              </View>
            </View>

            {/* Payoff diagram */}
            <PayoffDiagram
              config={{
                legs: [{
                  type: selectedContract.type,
                  strike: selectedContract.strike,
                  premium: selectedContract.ask,
                  quantity: 1,
                  position: 'long',
                }],
                currentPrice,
              }}
            />

            {/* Greeks */}
            <GreeksDisplay
              delta={selectedContract.greeks.delta}
              gamma={selectedContract.greeks.gamma}
              theta={selectedContract.greeks.theta}
              vega={selectedContract.greeks.vega}
              iv={selectedContract.iv}
              dte={Math.max(0, Math.round(
                (new Date(selectedContract.expirationDate).getTime() - Date.now()) / 86_400_000
              ))}
            />

            {/* Action buttons */}
            <View style={styles.actionRow}>
              <Pressable
                style={[styles.actionBtn, styles.buyBtn]}
                onPress={() => {}}
                accessibilityRole="button"
                accessibilityLabel={`Buy to open ${selectedContract.type} at ${selectedContract.strike}`}
              >
                <Text variant="subhead" style={styles.buyBtnText}>Buy to Open</Text>
              </Pressable>
              <Pressable
                style={[styles.actionBtn, styles.sellBtn]}
                onPress={() => {}}
                accessibilityRole="button"
                accessibilityLabel={`Sell to open ${selectedContract.type} at ${selectedContract.strike}`}
              >
                <Text variant="subhead" style={styles.sellBtnText}>Sell to Open</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      )}
    </View>
  );
}

OptionsChainLayoutComponent.displayName = 'OptionsChainLayout';
export const OptionsChainLayout = memo(OptionsChainLayoutComponent);

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
  },

  // Column headers
  colHeaders: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p2,
    paddingBottom: theme.spacing.p2,
  },
  strikeCol: {
    width: STRIKE_COL_WIDTH,
    alignItems: 'flex-start',
  },
  dataCol: {
    flex: 1,
    alignItems: 'center',
  },
  dataColNarrow: {
    width: 44,
    alignItems: 'center',
  },
  colHeaderLabel: {
    color: theme.colors.tertiaryLabel,
    ...theme.typography.caption2,
    letterSpacing: 0.5,
  },

  headerDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: theme.colors.separatorBold,
  },

  chainWrap: {
    flex: 1,
  },

  // Detail panel
  detailPanel: {
    maxHeight: '55%',
    borderTopWidth: 1,
    borderTopColor: theme.colors.separatorBold,
    backgroundColor: theme.colors.secondaryBackground,
  },

  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p3,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  typeBadge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: 3,
    borderRadius: theme.radii.xs,
  },
  panelStrike: {
    color: theme.colors.label,
    ...theme.typography.headlineSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  panelExpiry: {
    color: theme.colors.secondaryLabel,
    flex: 1,
  },
  panelMarkWrap: {
    alignItems: 'flex-end',
    gap: 2,
  },
  panelMetaLabel: {
    color: theme.colors.tertiaryLabel,
  },
  panelMarkValue: {
    color: theme.colors.label,
    ...theme.typography.subheadSemiBold,
    fontFamily: theme.fontFamily.mono,
  },
  dismissBtn: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  panelScroll: {
    gap: theme.spacing.p4,
    paddingHorizontal: theme.spacing.p4,
    paddingVertical: theme.spacing.p4,
    paddingBottom: theme.spacing.p6,
  },

  // Key stats 2×2 grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
    borderRadius: theme.radii.md,
    overflow: 'hidden',
  },
  statCell: {
    width: '50%',
    padding: theme.spacing.p3,
    gap: theme.spacing.p1,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: theme.colors.separator,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  statCellRight: {
    borderRightWidth: 0,
  },
  statCellBottom: {
    borderBottomWidth: 0,
  },
  statCellLabel: {
    color: theme.colors.tertiaryLabel,
  },
  statCellValue: {
    color: theme.colors.label,
    ...theme.typography.subheadSemiBold,
    fontFamily: theme.fontFamily.mono,
  },

  // Action buttons
  actionRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
  },
  actionBtn: {
    flex: 1,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
  },
  buyBtn: {
    backgroundColor: theme.colors.gain,
  },
  buyBtnText: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.accentButtonText,
  },
  sellBtn: {
    backgroundColor: theme.colors.loss,
  },
  sellBtnText: {
    ...theme.typography.subheadSemiBold,
    color: theme.colors.accentButtonText,
  },
}));
