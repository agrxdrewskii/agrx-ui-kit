// src/components/composites/FinancialStatementTable.tsx
// Tier 1 Composite — Financial data table with tab pills for statement type

import React, { memo, useState, useCallback, useMemo } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import type { ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text } from '../primitives';
import { GlassCard } from '../primitives/GlassCard';

// ── Types ────────────────────────────────────────────────────────
export interface FinancialRow {
  label: string;
  values: (number | null)[];
}

export interface FinancialStatement {
  type: 'income' | 'balance' | 'cashflow';
  periods: string[];
  rows: FinancialRow[];
}

export interface FinancialStatementTableProps {
  statements: FinancialStatement[];
  initialType?: 'income' | 'balance' | 'cashflow';
  style?: ViewStyle;
}

// ── Helpers ──────────────────────────────────────────────────────
type StatementType = 'income' | 'balance' | 'cashflow';

const TAB_LABELS: Record<StatementType, string> = {
  income: 'Income',
  balance: 'Balance Sheet',
  cashflow: 'Cash Flow',
};

const formatValue = (val: number | null): string => {
  if (val === null) return '—';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1_000_000_000) return `${sign}€${(abs / 1_000_000_000).toFixed(1)}B`;
  if (abs >= 1_000_000) return `${sign}€${(abs / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `${sign}€${(abs / 1_000).toFixed(1)}K`;
  return `${sign}€${abs.toFixed(2)}`;
};

// ── Component ────────────────────────────────────────────────────
function FinancialStatementTableComponent({
  statements,
  initialType = 'income',
  style,
}: FinancialStatementTableProps) {
  useUnistyles();
  const [selectedType, setSelectedType] = useState<StatementType>(initialType);

  const handleTabPress = useCallback((type: StatementType) => {
    setSelectedType(type);
  }, []);

  const activeStatement = useMemo(
    () => statements.find((s) => s.type === selectedType),
    [statements, selectedType],
  );

  const availableTypes = useMemo(
    () => statements.map((s) => s.type),
    [statements],
  );

  return (
    <GlassCard style={style}>
      <View style={styles.container}>
        {/* Tab pills */}
        <View style={styles.tabRow}>
          {availableTypes.map((type) => {
            const isActive = type === selectedType;
            return (
              <Pressable
                key={type}
                onPress={() => handleTabPress(type)}
                style={isActive ? styles.tabActive : styles.tab}
                accessibilityLabel={`View ${TAB_LABELS[type]}`}
                accessibilityRole="button"
              >
                <Text
                  variant="caption1"
                  style={isActive ? styles.tabTextActive : styles.tabText}
                >
                  {TAB_LABELS[type]}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Table */}
        {activeStatement && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            nestedScrollEnabled
          >
            <View style={styles.table}>
              {/* Header row */}
              <View style={styles.headerRow}>
                <View style={styles.labelCell}>
                  <Text variant="caption1" style={styles.headerText}>Metric</Text>
                </View>
                {activeStatement.periods.map((period) => (
                  <View key={period} style={styles.valueCell}>
                    <Text variant="caption1" style={styles.headerText}>
                      {period}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Data rows */}
              {activeStatement.rows.map((row, rowIdx) => (
                <View
                  key={row.label}
                  style={rowIdx % 2 === 0 ? styles.dataRow : styles.dataRowAlt}
                >
                  <View style={styles.labelCell}>
                    <Text variant="caption1" style={styles.rowLabel}>
                      {row.label}
                    </Text>
                  </View>
                  {row.values.map((val, colIdx) => {
                    const isNegative = val !== null && val < 0;
                    return (
                      <View key={`${row.label}-${colIdx}`} style={styles.valueCell}>
                        <Text
                          variant="caption1"
                          style={isNegative ? styles.valueNegative : styles.valueText}
                        >
                          {formatValue(val)}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              ))}
            </View>
          </ScrollView>
        )}

        {/* Legend */}
        <Text variant="caption2" style={styles.legend}>
          Values in millions (€M) unless noted. All figures audited.
        </Text>
      </View>
    </GlassCard>
  );
}

FinancialStatementTableComponent.displayName = 'FinancialStatementTable';

export const FinancialStatementTable = memo(FinancialStatementTableComponent);
export default FinancialStatementTable;

// ── Styles ───────────────────────────────────────────────────────
const styles = StyleSheet.create((theme) => ({
  container: {
    gap: theme.spacing.p3,
  },
  tabRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  tab: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  tabActive: {
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.accent,
  },
  tabText: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.secondaryLabel,
  },
  tabTextActive: {
    ...theme.typography.caption1SemiBold,
    color: theme.colors.accentButtonText,
  },
  table: {
    minWidth: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    paddingBottom: theme.spacing.p2,
  },
  dataRow: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.p2,
  },
  dataRowAlt: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.p2,
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.xs,
  },
  labelCell: {
    width: 140,
    paddingRight: theme.spacing.p2,
    justifyContent: 'center',
  },
  valueCell: {
    width: 100,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.p1,
  },
  headerText: {
    ...theme.typography.caption1Bold,
    color: theme.colors.label,
  },
  rowLabel: {
    color: theme.colors.secondaryLabel,
  },
  valueText: {
    color: theme.colors.label,
    fontFamily: theme.fontFamily.mono,
  },
  valueNegative: {
    color: theme.colors.loss,
    fontFamily: theme.fontFamily.mono,
  },
  legend: {
    color: theme.colors.tertiaryLabel,
    fontStyle: 'italic',
  },
}));
