// src/components/composites/ShareCardTemplate.tsx
// Tier 1 Composite — Three visual templates for share card content

import React, { memo, useMemo } from 'react';
import { View, type ViewStyle } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Text, Badge } from '../primitives';
import { SparklineChart } from '../charts/composites/SparklineChart';
import type { TimeSeriesPoint } from '../charts/core/chartTypes';
import type { ShareCardData, ShareTemplate } from './ShareCard';

export interface ShareCardTemplateProps {
  data: ShareCardData;
  template: ShareTemplate;
  style?: ViewStyle;
}

// ── Helpers ────────────────────────────────────────────────────────

function formatPnl(value: number): string {
  const sign = value >= 0 ? '+' : '−';
  return `${sign}€${Math.abs(value).toFixed(2)}`;
}

function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '−';
  return `${sign}${Math.abs(value).toFixed(1)}%`;
}

// ── Minimal Template ───────────────────────────────────────────────

const MinimalTemplate = memo(function MinimalTemplate({ data }: { data: ShareCardData }) {
  const badgeVariant = data.pnl >= 0 ? 'gain' : 'loss';

  return (
    <View style={minimalStyles.root}>
      {/* Symbol / Milestone / Dividend header */}
      {data.type === 'milestone' ? (
        <Text variant="headline" style={minimalStyles.symbol}>
          {data.milestoneIcon ?? '🏆'} {data.milestoneTitle}
        </Text>
      ) : data.type === 'dividend' ? (
        <Text variant="headline" style={minimalStyles.symbol}>
          Dividend Received
        </Text>
      ) : data.symbol ? (
        <Text variant="headline" style={minimalStyles.symbol}>
          {data.symbol}
        </Text>
      ) : null}

      {/* Large P&L */}
      <Text variant="title1" style={minimalStyles.pnl}>
        {formatPnl(data.pnl)}
      </Text>
      <Badge variant={badgeVariant} mono>{formatPercent(data.pnlPercent)}</Badge>

      {/* Separator */}
      <View style={minimalStyles.separator} />

      {/* Period + optional value */}
      {data.period && (
        <Text variant="caption1" style={minimalStyles.period}>
          {data.period}
        </Text>
      )}
      {data.type === 'dividend' && data.dividendAmount != null && (
        <Text variant="body" style={minimalStyles.dividend}>
          €{data.dividendAmount.toFixed(2)}
        </Text>
      )}
      {data.value != null && data.type !== 'dividend' && (
        <Text variant="caption1" style={minimalStyles.value}>
          Portfolio value: €{data.value.toFixed(2)}
        </Text>
      )}
    </View>
  );
});
MinimalTemplate.displayName = 'MinimalTemplate';

// ── Gradient Template ──────────────────────────────────────────────

const GradientTemplate = memo(function GradientTemplate({ data }: { data: ShareCardData }) {
  const { theme } = useUnistyles();
  const badgeVariant = data.pnl >= 0 ? 'gain' : 'loss';

  return (
    <View style={gradientStyles.root}>
      {/* Accent header bar */}
      <View style={[gradientStyles.headerBar, { backgroundColor: theme.colors.accent }]}>
        {data.type === 'milestone' ? (
          <Text variant="headline" style={gradientStyles.headerText}>
            {data.milestoneIcon ?? '🏆'} {data.milestoneTitle}
          </Text>
        ) : data.type === 'dividend' ? (
          <Text variant="headline" style={gradientStyles.headerText}>
            Dividend Received
          </Text>
        ) : data.symbol ? (
          <Text variant="headline" style={gradientStyles.headerText}>
            {data.symbol}
          </Text>
        ) : (
          <Text variant="headline" style={gradientStyles.headerText}>
            Portfolio
          </Text>
        )}
        {data.period && (
          <Text variant="caption1" style={gradientStyles.headerPeriod}>
            {data.period}
          </Text>
        )}
      </View>

      {/* P&L body */}
      <Text variant="title1" style={gradientStyles.pnl}>
        {formatPnl(data.pnl)}
      </Text>
      <Badge variant={badgeVariant} mono>{formatPercent(data.pnlPercent)}</Badge>

      {data.type === 'dividend' && data.dividendAmount != null && (
        <Text variant="body" style={gradientStyles.dividend}>
          €{data.dividendAmount.toFixed(2)}
        </Text>
      )}
      {data.value != null && data.type !== 'dividend' && (
        <Text variant="caption1" style={gradientStyles.value}>
          Portfolio value: €{data.value.toFixed(2)}
        </Text>
      )}
    </View>
  );
});
GradientTemplate.displayName = 'GradientTemplate';

// ── Chart Template ─────────────────────────────────────────────────

/** Generate simple mock sparkline data from P&L direction */
function generateSparklineData(pnl: number, points: number = 20): TimeSeriesPoint[] {
  const now = Date.now();
  const msStep = 86400000; // 1 day
  const direction = pnl >= 0 ? 1 : -1;
  const result: TimeSeriesPoint[] = [];

  let value = 100;
  for (let i = 0; i < points; i++) {
    const noise = (Math.random() - 0.45) * 4;
    const trend = direction * 0.3;
    value += trend + noise;
    result.push({ timestamp: now - (points - i) * msStep, value });
  }
  return result;
}

const ChartTemplate = memo(function ChartTemplate({ data }: { data: ShareCardData }) {
  const badgeVariant = data.pnl >= 0 ? 'gain' : 'loss';

  const sparklineData = useMemo(() => generateSparklineData(data.pnl), [data.pnl]);

  return (
    <View style={chartStyles.root}>
      {data.type === 'milestone' ? (
        <Text variant="headline" style={chartStyles.symbol}>
          {data.milestoneIcon ?? '🏆'} {data.milestoneTitle}
        </Text>
      ) : data.type === 'dividend' ? (
        <Text variant="headline" style={chartStyles.symbol}>
          Dividend Received
        </Text>
      ) : data.symbol ? (
        <Text variant="headline" style={chartStyles.symbol}>
          {data.symbol}
        </Text>
      ) : null}

      {/* Mini sparkline */}
      <SparklineChart data={sparklineData} height={48} />

      {/* P&L */}
      <Text variant="title1" style={chartStyles.pnl}>
        {formatPnl(data.pnl)}
      </Text>
      <Badge variant={badgeVariant} mono>{formatPercent(data.pnlPercent)}</Badge>

      {data.period && (
        <Text variant="caption1" style={chartStyles.period}>
          {data.period}
        </Text>
      )}
      {data.type === 'dividend' && data.dividendAmount != null && (
        <Text variant="body" style={chartStyles.dividend}>
          €{data.dividendAmount.toFixed(2)}
        </Text>
      )}
      {data.value != null && data.type !== 'dividend' && (
        <Text variant="caption1" style={chartStyles.value}>
          Portfolio value: €{data.value.toFixed(2)}
        </Text>
      )}
    </View>
  );
});
ChartTemplate.displayName = 'ChartTemplate';

// ── Main Component ─────────────────────────────────────────────────

function ShareCardTemplateComponent({
  data,
  template,
  style,
}: ShareCardTemplateProps): React.JSX.Element {
  const content = useMemo(() => {
    switch (template) {
      case 'gradient':
        return <GradientTemplate data={data} />;
      case 'chart':
        return <ChartTemplate data={data} />;
      case 'minimal':
      default:
        return <MinimalTemplate data={data} />;
    }
  }, [template, data]);

  return <View style={style}>{content}</View>;
}

ShareCardTemplateComponent.displayName = 'ShareCardTemplate';

export const ShareCardTemplate = memo(ShareCardTemplateComponent);
export default ShareCardTemplate;

// ── Styles ─────────────────────────────────────────────────────────

const minimalStyles = StyleSheet.create((theme) => ({
  root: {
    gap: theme.spacing.p2,
  },
  symbol: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  pnl: {
    color: theme.colors.label,
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.separator,
    marginVertical: theme.spacing.p1,
  },
  period: {
    color: theme.colors.secondaryLabel,
  },
  value: {
    color: theme.colors.tertiaryLabel,
  },
  dividend: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
}));

const gradientStyles = StyleSheet.create((theme) => ({
  root: {
    gap: theme.spacing.p2,
  },
  headerBar: {
    borderRadius: theme.radii.sm,
    paddingHorizontal: theme.spacing.p3,
    paddingVertical: theme.spacing.p2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    ...theme.typography.headlineBold,
    color: theme.colors.accentButtonText,
  },
  headerPeriod: {
    color: theme.colors.accentButtonText,
  },
  pnl: {
    color: theme.colors.label,
  },
  value: {
    color: theme.colors.tertiaryLabel,
  },
  dividend: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
}));

const chartStyles = StyleSheet.create((theme) => ({
  root: {
    gap: theme.spacing.p2,
  },
  symbol: {
    ...theme.typography.headlineBold,
    color: theme.colors.label,
  },
  sparkline: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
    height: 36,
  },
  pnl: {
    color: theme.colors.label,
  },
  period: {
    color: theme.colors.secondaryLabel,
  },
  value: {
    color: theme.colors.tertiaryLabel,
  },
  dividend: {
    ...theme.typography.bodySemiBold,
    color: theme.colors.label,
  },
}));
