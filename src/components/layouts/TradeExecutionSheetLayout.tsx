// src/components/layouts/TradeExecutionSheetLayout.tsx
// Tier 2 Layout — Options-specific trade execution sheet
//
// Full flow:
//   • Action selector: Buy/Sell × Call/Put with Open/Close qualifier
//   • Contract identifier header: "AAPL $185 Call · Mar 14 · 20d · ITM"
//   • Expiration picker — horizontal scrollable chips
//   • Strike stepper (±5 increments)
//   • Bid / Ask / Mark pricing with spread
//   • Limit price with ±$0.05 steppers + Bid/Mark/Ask presets
//   • Contract quantity stepper (× 100 shares notation)
//   • Mini payoff diagram at expiration
//   • Risk metrics (advanced): max profit/loss, break-even, DTE warning
//   • Greeks row (advanced): delta, gamma, theta, vega, IV, DTE
//   • Review → read-only card → Swipe to Submit
//   • Post-submit: Processing / Success / Error states

import React, { memo, useState, useCallback, useRef } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';
import { Ionicons } from '@expo/vector-icons';
import { Text } from '../primitives/Text';
import { GlassCard } from '../primitives/GlassCard';
import { SwipeToConfirmButton } from '../composites/SwipeToConfirmButton';
import { ExpirationPicker } from '../composites/ExpirationPicker';
import { GreeksDisplay } from '../composites/GreeksDisplay';
import { ModeAwareLabel } from '../composites/ModeAwareLabel';
import { PayoffDiagram } from '../charts/composites/PayoffDiagram';
import { useModeStore } from '../../stores/useModeStore';
import type { OptionContract } from '../composites/OptionsChainRow';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type OptionSide = 'buy' | 'sell';
type OptionPosition = 'open' | 'close';
type SubmitState = 'idle' | 'processing' | 'success' | 'error';

export interface OptionsOrderResult {
  action: OptionSide;
  position: OptionPosition;
  optionType: 'call' | 'put';
  strike: number;
  expiration: string;
  quantity: number;
  limitPrice: number;
}

export interface TradeExecutionSheetLayoutProps {
  symbol: string;
  companyName?: string;
  contract: OptionContract;
  currentPrice: number;
  expirations?: string[];
  onClose: () => void;
  onOrderPlace: (order: OptionsOrderResult) => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function formatExpDate(iso: string): string {
  const d = new Date(iso);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

function getDTE(iso: string): number {
  return Math.max(0, Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000));
}

function generateDefaultExpirations(base: string): string[] {
  const d = new Date(base);
  return [0, 14, 30, 60, 90].map((offset) => {
    const nd = new Date(d);
    nd.setDate(nd.getDate() + offset);
    return nd.toISOString().slice(0, 10);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// OptionsActionSelector — Buy/Sell × Call/Put
// ─────────────────────────────────────────────────────────────────────────────

interface OptionsActionSelectorProps {
  action: OptionSide;
  optionType: 'call' | 'put';
  onActionChange: (a: OptionSide) => void;
  onTypeChange: (t: 'call' | 'put') => void;
}

const OptionsActionSelector = memo(function OptionsActionSelector({
  action, optionType, onActionChange, onTypeChange,
}: OptionsActionSelectorProps) {
  const { theme } = useUnistyles();
  const isBuy = action === 'buy';
  const isCall = optionType === 'call';

  return (
    <View style={styles.actionSelectorRow}>
      <View style={styles.actionGroup}>
        <Pressable
          onPress={() => onActionChange('buy')}
          style={[styles.actionTab, { backgroundColor: isBuy ? theme.colors.gain : theme.colors.tertiaryBackground }]}
          accessibilityRole="button"
          accessibilityLabel="Buy"
          accessibilityState={{ selected: isBuy }}
        >
          <Text variant="subheadBold" style={{ color: isBuy ? theme.colors.accentButtonText : theme.colors.secondaryLabel }}>
            Buy
          </Text>
        </Pressable>
        <Pressable
          onPress={() => onActionChange('sell')}
          style={[styles.actionTab, { backgroundColor: !isBuy ? theme.colors.loss : theme.colors.tertiaryBackground }]}
          accessibilityRole="button"
          accessibilityLabel="Sell"
          accessibilityState={{ selected: !isBuy }}
        >
          <Text variant="subheadBold" style={{ color: !isBuy ? theme.colors.accentButtonText : theme.colors.secondaryLabel }}>
            Sell
          </Text>
        </Pressable>
      </View>
      <View style={[styles.actionDivider, { backgroundColor: theme.colors.separator }]} />
      <View style={styles.actionGroup}>
        <Pressable
          onPress={() => onTypeChange('call')}
          style={[styles.actionTab, { backgroundColor: isCall ? theme.colors.accent : theme.colors.tertiaryBackground }]}
          accessibilityRole="button"
          accessibilityLabel="Call"
          accessibilityState={{ selected: isCall }}
        >
          <Text variant="subheadBold" style={{ color: isCall ? theme.colors.accentButtonText : theme.colors.secondaryLabel }}>
            Call
          </Text>
        </Pressable>
        <Pressable
          onPress={() => onTypeChange('put')}
          style={[styles.actionTab, { backgroundColor: !isCall ? theme.colors.orange : theme.colors.tertiaryBackground }]}
          accessibilityRole="button"
          accessibilityLabel="Put"
          accessibilityState={{ selected: !isCall }}
        >
          <Text variant="subheadBold" style={{ color: !isCall ? theme.colors.accentButtonText : theme.colors.secondaryLabel }}>
            Put
          </Text>
        </Pressable>
      </View>
    </View>
  );
});
OptionsActionSelector.displayName = 'OptionsActionSelector';

// ─────────────────────────────────────────────────────────────────────────────
// ContractHeader
// ─────────────────────────────────────────────────────────────────────────────

interface ContractHeaderProps {
  symbol: string;
  currentPrice: number;
  optionType: 'call' | 'put';
  strike: number;
  expiration: string;
  action: OptionSide;
  position: OptionPosition;
  isITM: boolean;
}

const ContractHeader = memo(function ContractHeader({
  symbol, currentPrice, optionType, strike, expiration, action, position, isITM,
}: ContractHeaderProps) {
  const { theme } = useUnistyles();
  const dte = getDTE(expiration);
  const isCall = optionType === 'call';
  const isBuy = action === 'buy';
  const actionQualifier = isBuy
    ? position === 'open' ? 'Buy to Open' : 'Buy to Close'
    : position === 'open' ? 'Sell to Open' : 'Sell to Close';
  const typeColor = isCall ? theme.colors.accent : theme.colors.orange;
  const typeTint = isCall ? theme.colors.accentTint : theme.colors.orangeTint;

  return (
    <View style={styles.contractHeaderContainer}>
      <View style={styles.contractIdentifierRow}>
        <Text variant="title3" style={{ color: theme.colors.label }}>{symbol}</Text>
        <Text variant="title3" style={{ color: typeColor, fontFamily: theme.fontFamily.monoSemiBold }}>${strike.toFixed(0)}</Text>
        <View style={[styles.contractTypeBadge, { backgroundColor: typeTint }]}>
          <Text variant="caption1SemiBold" style={{ color: typeColor }}>{isCall ? 'CALL' : 'PUT'}</Text>
        </View>
      </View>
      <View style={styles.contractMetaRow}>
        <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>{formatExpDate(expiration)}</Text>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>·</Text>
        <Text
          variant="caption1"
          style={{ color: dte <= 7 ? theme.colors.loss : dte <= 14 ? theme.colors.warn : theme.colors.tertiaryLabel, fontFamily: theme.fontFamily.mono }}
        >
          {dte}d
        </Text>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>·</Text>
        {isITM ? (
          <View style={[styles.itmBadge, { backgroundColor: isCall ? theme.colors.gainSoft : theme.colors.lossSoft }]}>
            <Text variant="caption2" style={{ color: isCall ? theme.colors.gain : theme.colors.loss }}>ITM</Text>
          </View>
        ) : (
          <Text variant="caption2" style={{ color: theme.colors.quaternaryLabel }}>OTM</Text>
        )}
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>·</Text>
        <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>{actionQualifier}</Text>
      </View>
      <Text variant="caption2" style={{ color: theme.colors.quaternaryLabel }}>{symbol} @ ${currentPrice.toFixed(2)}</Text>
    </View>
  );
});
ContractHeader.displayName = 'ContractHeader';

// ─────────────────────────────────────────────────────────────────────────────
// OptionBidAsk
// ─────────────────────────────────────────────────────────────────────────────

interface OptionBidAskProps {
  bid: number;
  ask: number;
}

const OptionBidAsk = memo(function OptionBidAsk({ bid, ask }: OptionBidAskProps) {
  const { theme } = useUnistyles();
  const mark = (bid + ask) / 2;
  const spread = (ask - bid).toFixed(2);

  return (
    <View style={styles.bidAskContainer}>
      <View style={styles.bidAskCol}>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>BID</Text>
        <Text variant="title3" style={{ color: theme.colors.loss, fontFamily: theme.fontFamily.monoSemiBold }}>${bid.toFixed(2)}</Text>
      </View>
      <View style={styles.bidAskMidCol}>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>MARK</Text>
        <Text variant="subheadBold" style={{ color: theme.colors.label, fontFamily: theme.fontFamily.monoSemiBold }}>${mark.toFixed(2)}</Text>
        <Text variant="caption2" style={{ color: theme.colors.quaternaryLabel }}>Spread {spread}</Text>
      </View>
      <View style={styles.bidAskColRight}>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>ASK</Text>
        <Text variant="title3" style={{ color: theme.colors.gain, fontFamily: theme.fontFamily.monoSemiBold }}>${ask.toFixed(2)}</Text>
      </View>
    </View>
  );
});
OptionBidAsk.displayName = 'OptionBidAsk';

// ─────────────────────────────────────────────────────────────────────────────
// StrikeStepper
// ─────────────────────────────────────────────────────────────────────────────

interface StrikeStepperProps {
  strike: number;
  currentPrice: number;
  step?: number;
  onChange: (s: number) => void;
}

const StrikeStepper = memo(function StrikeStepper({ strike, currentPrice, step = 5, onChange }: StrikeStepperProps) {
  const { theme } = useUnistyles();
  const moneyness = strike > currentPrice ? 'OTM' : strike < currentPrice ? 'ITM' : 'ATM';
  const moneynessColor = moneyness === 'ATM' ? theme.colors.accent : moneyness === 'ITM' ? theme.colors.gain : theme.colors.tertiaryLabel;

  return (
    <View style={styles.stepperContainer}>
      <Pressable
        onPress={() => onChange(strike - step)}
        style={styles.stepperBtn}
        accessibilityRole="button"
        accessibilityLabel={`Decrease strike by ${step}`}
      >
        <Ionicons name="remove" size={20} color={theme.colors.label} />
      </Pressable>
      <View style={styles.stepperValue}>
        <Text variant="title2" style={{ fontFamily: theme.fontFamily.monoSemiBold, color: theme.colors.label }}>${strike.toFixed(0)}</Text>
        <Text variant="caption2" style={{ color: moneynessColor }}>{moneyness}</Text>
      </View>
      <Pressable
        onPress={() => onChange(strike + step)}
        style={styles.stepperBtn}
        accessibilityRole="button"
        accessibilityLabel={`Increase strike by ${step}`}
      >
        <Ionicons name="add" size={20} color={theme.colors.label} />
      </Pressable>
    </View>
  );
});
StrikeStepper.displayName = 'StrikeStepper';

// ─────────────────────────────────────────────────────────────────────────────
// ContractQty
// ─────────────────────────────────────────────────────────────────────────────

interface ContractQtyProps {
  value: number;
  onChange: (v: number) => void;
}

const ContractQty = memo(function ContractQty({ value, onChange }: ContractQtyProps) {
  const { theme } = useUnistyles();
  const atMin = value <= 1;

  return (
    <View style={styles.stepperContainer}>
      <Pressable
        onPress={() => !atMin && onChange(value - 1)}
        disabled={atMin}
        style={[styles.stepperBtn, { opacity: atMin ? 0.35 : 1 }]}
        accessibilityRole="button"
        accessibilityLabel="Decrease contracts"
        accessibilityState={{ disabled: atMin }}
      >
        <Ionicons name="remove" size={20} color={atMin ? theme.colors.quaternaryLabel : theme.colors.label} />
      </Pressable>
      <View style={styles.contractQtyValue}>
        <Text variant="title3" style={{ fontFamily: theme.fontFamily.monoSemiBold, color: theme.colors.label }}>{value}</Text>
        <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>contracts</Text>
        <Text variant="caption2" style={{ color: theme.colors.quaternaryLabel }}>× 100 shares</Text>
      </View>
      <Pressable
        onPress={() => onChange(value + 1)}
        style={styles.stepperBtn}
        accessibilityRole="button"
        accessibilityLabel="Increase contracts"
      >
        <Ionicons name="add" size={20} color={theme.colors.label} />
      </Pressable>
    </View>
  );
});
ContractQty.displayName = 'ContractQty';

// ─────────────────────────────────────────────────────────────────────────────
// RiskMetricRow
// ─────────────────────────────────────────────────────────────────────────────

interface RiskMetricRowProps {
  label: string;
  value: string;
  valueColor?: string;
  isLast?: boolean;
}

const RiskMetricRow = memo(function RiskMetricRow({ label, value, valueColor, isLast }: RiskMetricRowProps) {
  const { theme } = useUnistyles();
  return (
    <View style={[styles.riskRow, !isLast ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: theme.colors.separator } : undefined]}>
      <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>{label}</Text>
      <Text variant="footnoteSemiBold" style={{ fontFamily: theme.fontFamily.mono, color: valueColor ?? theme.colors.label }}>{value}</Text>
    </View>
  );
});
RiskMetricRow.displayName = 'RiskMetricRow';

// ─────────────────────────────────────────────────────────────────────────────
// OptionsPostSubmit
// ─────────────────────────────────────────────────────────────────────────────

interface OptionsPostSubmitProps {
  state: 'processing' | 'success' | 'error';
  symbol: string;
  quantity: number;
  strike: number;
  optionType: 'call' | 'put';
  expiration: string;
  action: OptionSide;
  limitPrice: number;
  onDone: () => void;
  onTradeAgain: () => void;
}

const OptionsPostSubmit = memo(function OptionsPostSubmit({
  state, symbol, quantity, strike, optionType, expiration, action, limitPrice, onDone, onTradeAgain,
}: OptionsPostSubmitProps) {
  const { theme } = useUnistyles();
  const isBuy = action === 'buy';
  const isCall = optionType === 'call';
  const typeColor = isCall ? theme.colors.accent : theme.colors.orange;

  if (state === 'processing') {
    return (
      <View style={styles.postCenter}>
        <Ionicons name="hourglass-outline" size={48} color={theme.colors.accent} />
        <Text variant="title3" style={styles.postTitle}>Submitting order…</Text>
        <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel, textAlign: 'center' }}>Routing to exchange</Text>
      </View>
    );
  }

  if (state === 'success') {
    return (
      <View style={styles.postCenter}>
        <View style={[styles.postIconCircle, { backgroundColor: theme.colors.gainSoft }]}>
          <Ionicons name="checkmark" size={32} color={theme.colors.gain} />
        </View>
          <Text variant="title3" style={{ textAlign: 'center', marginTop: theme.spacing.p1, color: theme.colors.gain }}>Order Placed</Text>
        <Text variant="body" style={{ color: theme.colors.label, textAlign: 'center' }}>
          {isBuy ? 'Bought' : 'Sold'} {quantity}{' '}
          <Text variant="body" style={{ color: typeColor }}>{symbol} ${strike} {isCall ? 'Call' : 'Put'}</Text>
          {'\n'}{formatExpDate(expiration)} · {getDTE(expiration)}d · @ ${limitPrice.toFixed(2)}
        </Text>
        <View style={styles.postActionRow}>
          <Pressable
            onPress={onTradeAgain}
            style={[styles.postSecondaryBtn, { borderColor: theme.colors.separator }]}
            accessibilityRole="button"
            accessibilityLabel="Trade again"
          >
            <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Trade Again</Text>
          </Pressable>
          <Pressable
            onPress={onDone}
            style={[styles.postPrimaryBtn, { backgroundColor: theme.colors.gain }]}
            accessibilityRole="button"
            accessibilityLabel="Done"
          >
            <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Done</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.postCenter}>
      <View style={[styles.postIconCircle, { backgroundColor: theme.colors.lossSoft }]}>
        <Ionicons name="close" size={32} color={theme.colors.loss} />
      </View>
          <Text variant="title3" style={{ textAlign: 'center', marginTop: theme.spacing.p1, color: theme.colors.loss }}>Order Failed</Text>
      <Text variant="body" style={{ color: theme.colors.label, textAlign: 'center' }}>
        Your order could not be placed. Check your buying power and try again.
      </Text>
      <View style={styles.postActionRow}>
        <Pressable
          onPress={onDone}
          style={[styles.postSecondaryBtn, { borderColor: theme.colors.separator }]}
          accessibilityRole="button"
          accessibilityLabel="Dismiss"
        >
          <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Dismiss</Text>
        </Pressable>
        <Pressable
          onPress={onTradeAgain}
          style={[styles.postPrimaryBtn, { backgroundColor: theme.colors.accent }]}
          accessibilityRole="button"
          accessibilityLabel="Try again"
        >
          <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Try Again</Text>
        </Pressable>
      </View>
    </View>
  );
});
OptionsPostSubmit.displayName = 'OptionsPostSubmit';

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────

function TradeExecutionSheetLayoutComponent({
  symbol,
  companyName,
  contract,
  currentPrice,
  expirations: expirationsProp,
  onClose,
  onOrderPlace,
}: TradeExecutionSheetLayoutProps): React.JSX.Element {
  const { theme } = useUnistyles();
  const mode = useModeStore((s) => s.mode);

  const expirations = expirationsProp ?? generateDefaultExpirations(contract.expirationDate);

  const [action, setAction] = useState<OptionSide>('buy');
  const [optionType, setOptionType] = useState<'call' | 'put'>(contract.type);
  const [position, setPosition] = useState<OptionPosition>('open');
  const [selectedExpiration, setSelectedExpiration] = useState(contract.expirationDate);
  const [strike, setStrike] = useState(contract.strike);
  const [quantity, setQuantity] = useState(1);
  const [limitPrice, setLimitPrice] = useState(() => ((contract.bid + contract.ask) / 2).toFixed(2));
  const [isReviewing, setIsReviewing] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const scrollRef = useRef<ScrollView>(null);

  const isBuy = action === 'buy';
  const isCall = optionType === 'call';
  const dte = getDTE(selectedExpiration);
  const mark = (contract.bid + contract.ask) / 2;
  const parsedLimit = parseFloat(limitPrice);
  const premiumPerContract = parsedLimit * 100;
  const totalCost = premiumPerContract * quantity;
  const breakevenPrice = isCall ? strike + parsedLimit : strike - parsedLimit;

  const qualifier = isBuy
    ? position === 'open' ? 'Buy to Open' : 'Buy to Close'
    : position === 'open' ? 'Sell to Open' : 'Sell to Close';
  const swipeText = `${qualifier} · ${quantity} × ${symbol} $${strike} ${isCall ? 'Call' : 'Put'}`;

  const handleActionChange = useCallback((a: OptionSide) => { setAction(a); setIsReviewing(false); }, []);
  const handleTypeChange = useCallback((t: 'call' | 'put') => { setOptionType(t); setIsReviewing(false); }, []);
  const handleExpirationSelect = useCallback((exp: string) => { setSelectedExpiration(exp); setIsReviewing(false); }, []);
  const handleStrikeChange = useCallback((s: number) => { setStrike(s); setIsReviewing(false); }, []);
  const handleQtyChange = useCallback((v: number) => { setQuantity(v); setIsReviewing(false); }, []);
  const handleReview = useCallback(() => {
    setIsReviewing(true);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, []);
  const handleEdit = useCallback(() => { setIsReviewing(false); }, []);
  const handlePlaceOrder = useCallback(() => {
    setSubmitState('processing');
    setTimeout(() => { setSubmitState('success'); }, 1200);
    onOrderPlace({ action, position, optionType, strike, expiration: selectedExpiration, quantity, limitPrice: parsedLimit });
  }, [action, position, optionType, strike, selectedExpiration, quantity, parsedLimit, onOrderPlace]);
  const handleDone = useCallback(() => { onClose(); }, [onClose]);
  const handleTradeAgain = useCallback(() => { setSubmitState('idle'); setIsReviewing(false); setQuantity(1); }, []);
  const handleStopPropagation = useCallback((e: { stopPropagation: () => void }) => { e.stopPropagation(); }, []);

  if (submitState !== 'idle') {
    return (
      <Pressable onPress={handleDone} style={styles.overlay} accessibilityLabel="Close" accessibilityRole="button">
        <Pressable onPress={handleStopPropagation} style={styles.sheetContainer} accessibilityRole="none">
          <View style={styles.dragHandle} />
          <OptionsPostSubmit
            state={submitState}
            symbol={symbol}
            quantity={quantity}
            strike={strike}
            optionType={optionType}
            expiration={selectedExpiration}
            action={action}
            limitPrice={parsedLimit}
            onDone={handleDone}
            onTradeAgain={handleTradeAgain}
          />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={handleDone} style={styles.overlay} accessibilityLabel="Close trade sheet" accessibilityRole="button">
      <Pressable onPress={handleStopPropagation} style={styles.sheetContainer} accessibilityRole="none">
        <View style={styles.dragHandle} />

        {/* Sticky Header */}
        <View style={styles.stickyHeader}>
          <View style={styles.headerTopRow}>
            <View style={styles.headerSymbol}>
              <Text variant="title3" style={{ color: theme.colors.label }}>{symbol}</Text>
              {companyName ? <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel }}>{companyName}</Text> : null}
            </View>
            <Pressable onPress={handleDone} style={styles.closeBtn} accessibilityRole="button" accessibilityLabel="Close" hitSlop={8}>
              <Ionicons name="close" size={22} color={theme.colors.secondaryLabel} />
            </Pressable>
          </View>
          <OptionsActionSelector action={action} optionType={optionType} onActionChange={handleActionChange} onTypeChange={handleTypeChange} />
        </View>

        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Contract identifier */}
          <ContractHeader
            symbol={symbol}
            currentPrice={currentPrice}
            optionType={optionType}
            strike={strike}
            expiration={selectedExpiration}
            action={action}
            position={position}
            isITM={contract.isITM}
          />

          {/* Open / Close toggle */}
          {!isReviewing ? (
            <View style={styles.positionRow}>
              {(['open', 'close'] as OptionPosition[]).map((pos) => {
                const isSelected = position === pos;
                return (
                  <Pressable
                    key={pos}
                    onPress={() => setPosition(pos)}
                    style={[
                      styles.positionTab,
                      {
                        backgroundColor: isSelected ? theme.colors.accentTint : theme.colors.tertiaryBackground,
                        borderColor: isSelected ? theme.colors.accent : theme.colors.separator,
                      },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel={pos === 'open' ? 'Open position' : 'Close position'}
                    accessibilityState={{ selected: isSelected }}
                  >
                    <Text variant="caption1SemiBold" style={{ color: isSelected ? theme.colors.accent : theme.colors.secondaryLabel }}>
                      {pos === 'open' ? 'Open' : 'Close'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : null}

          {/* Expiration Picker */}
          {!isReviewing ? (
            <GlassCard style={styles.sectionNoPad}>
                <Text variant="caption1" style={{ paddingHorizontal: theme.spacing.p3, color: theme.colors.secondaryLabel }}>Expiration</Text>
              <ExpirationPicker expirations={expirations} selected={selectedExpiration} onSelect={handleExpirationSelect} />
            </GlassCard>
          ) : null}

          {/* Strike Stepper */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Strike Price</Text>
              <StrikeStepper strike={strike} currentPrice={currentPrice} onChange={handleStrikeChange} />
            </GlassCard>
          ) : null}

          {/* Bid / Ask / Mark */}
          <OptionBidAsk bid={contract.bid} ask={contract.ask} />

          {/* Limit Price */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <View style={styles.priceInputRow}>
                <View style={styles.priceInputLeft}>
                  <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Limit Price</Text>
                  <Text variant="title2" style={{ fontFamily: theme.fontFamily.monoSemiBold, color: theme.colors.label }}>
                    ${isNaN(parsedLimit) ? '—' : parsedLimit.toFixed(2)}
                  </Text>
                  <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>
                    × 100 = ${isNaN(parsedLimit) ? '—' : premiumPerContract.toFixed(2)} / contract
                  </Text>
                </View>
                <View style={styles.priceButtons}>
                  <Pressable
                    onPress={() => setLimitPrice(((parsedLimit || 0) + 0.05).toFixed(2))}
                    style={[styles.priceStepBtn, { borderColor: theme.colors.separator }]}
                    accessibilityRole="button"
                    accessibilityLabel="Increase price by 5 cents"
                  >
                    <Ionicons name="chevron-up" size={16} color={theme.colors.label} />
                    <Text variant="caption2" style={{ color: theme.colors.secondaryLabel }}>+$0.05</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setLimitPrice(Math.max(0.01, (parsedLimit || 0) - 0.05).toFixed(2))}
                    style={[styles.priceStepBtn, { borderColor: theme.colors.separator }]}
                    accessibilityRole="button"
                    accessibilityLabel="Decrease price by 5 cents"
                  >
                    <Ionicons name="chevron-down" size={16} color={theme.colors.label} />
                    <Text variant="caption2" style={{ color: theme.colors.secondaryLabel }}>-$0.05</Text>
                  </Pressable>
                </View>
              </View>
              <View style={styles.pricePresets}>
                {([
                  { label: 'Bid', value: contract.bid },
                  { label: 'Mark', value: mark },
                  { label: 'Ask', value: contract.ask },
                ] as { label: string; value: number }[]).map(({ label, value }) => {
                  const isActive = Math.abs(parsedLimit - value) < 0.005;
                  return (
                    <Pressable
                      key={label}
                      onPress={() => setLimitPrice(value.toFixed(2))}
                      style={[
                        styles.pricePresetBtn,
                        {
                          backgroundColor: isActive ? theme.colors.accentTint : theme.colors.tertiaryBackground,
                          borderColor: isActive ? theme.colors.accent : theme.colors.separator,
                        },
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel={`Set price to ${label} ${value.toFixed(2)}`}
                    >
                      <Text variant="caption2" style={{ color: theme.colors.tertiaryLabel }}>{label}</Text>
                      <Text
                        variant="caption1SemiBold"
                        style={{ fontFamily: theme.fontFamily.monoSemiBold, color: isActive ? theme.colors.accent : theme.colors.label }}
                      >
                        ${value.toFixed(2)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </GlassCard>
          ) : null}

          {/* Contracts Quantity */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>
                <ModeAwareLabel simple="Quantity" advanced="Contracts" />
              </Text>
              <ContractQty value={quantity} onChange={handleQtyChange} />
            </GlassCard>
          ) : null}

          {/* Mini Payoff Diagram */}
          {!isReviewing ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Payoff at Expiration</Text>
              <PayoffDiagram
                config={{
                  legs: [{
                    type: optionType,
                    strike,
                    premium: parsedLimit,
                    quantity,
                    position: isBuy ? 'long' : 'short',
                  }],
                  currentPrice,
                }}
                height={160}
              />
            </GlassCard>
          ) : null}

          {/* Risk Metrics (advanced) */}
          {!isReviewing && mode === 'advanced' ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Risk Metrics</Text>
              <RiskMetricRow
                label={isBuy ? 'Max Loss (Premium)' : 'Max Profit (Premium)'}
                value={`$${totalCost.toFixed(2)}`}
                valueColor={isBuy ? theme.colors.loss : theme.colors.gain}
              />
              {isBuy ? (
                <RiskMetricRow label="Max Profit" value={isCall ? 'Unlimited' : `$${totalCost.toFixed(2)}`} valueColor={theme.colors.gain} />
              ) : (
                <RiskMetricRow label="Max Loss" value={isCall ? 'Unlimited' : `$${totalCost.toFixed(2)}`} valueColor={theme.colors.loss} />
              )}
              <RiskMetricRow label="Break-even" value={`$${breakevenPrice.toFixed(2)}`} />
              <RiskMetricRow
                label="DTE"
                value={`${dte} days`}
                valueColor={dte <= 7 ? theme.colors.loss : dte <= 14 ? theme.colors.warn : undefined}
                isLast
              />
            </GlassCard>
          ) : null}

          {/* Greeks (advanced) */}
          {!isReviewing && mode === 'advanced' && contract.greeks ? (
            <GlassCard style={styles.section}>
              <Text variant="caption1" style={{ color: theme.colors.secondaryLabel }}>Greeks</Text>
              <GreeksDisplay
                delta={contract.greeks.delta}
                gamma={contract.greeks.gamma}
                theta={contract.greeks.theta}
                vega={contract.greeks.vega}
                iv={contract.iv}
                dte={dte}
              />
            </GlassCard>
          ) : null}

          {/* Review Card */}
          {isReviewing ? (
            <GlassCard style={styles.reviewCard}>
              <View style={styles.reviewHeaderRow}>
                <Ionicons name="document-text-outline" size={18} color={theme.colors.accent} />
                <Text variant="subheadSemiBold" style={{ color: theme.colors.label }}>Review Order</Text>
              </View>
              <View style={[styles.reviewContractLine, { borderBottomColor: theme.colors.separator }]}>
                <View style={[styles.reviewSideBadge, { backgroundColor: isBuy ? theme.colors.gainSoft : theme.colors.lossSoft }]}>
                  <Text variant="caption1SemiBold" style={{ color: isBuy ? theme.colors.gain : theme.colors.loss }}>
                    {isBuy ? 'BUY' : 'SELL'}
                  </Text>
                </View>
                <Text variant="subheadSemiBold" style={{ color: theme.colors.label, flex: 1 }}>
                  {quantity} × {symbol} ${strike} {isCall ? 'Call' : 'Put'}
                </Text>
                <Text variant="caption1" style={{ color: theme.colors.tertiaryLabel }}>{qualifier}</Text>
              </View>
              <RiskMetricRow label="Expiration" value={`${formatExpDate(selectedExpiration)} · ${dte}d`} />
              <RiskMetricRow label="Order Type" value="Limit" />
              <RiskMetricRow label="Limit Price" value={`$${parsedLimit.toFixed(2)}`} />
              <RiskMetricRow label="Quantity" value={`${quantity} contract${quantity > 1 ? 's' : ''}`} />
              <RiskMetricRow
                label={isBuy ? 'Total Debit' : 'Total Credit'}
                value={`$${totalCost.toFixed(2)}`}
                valueColor={isBuy ? theme.colors.loss : theme.colors.gain}
              />
              <RiskMetricRow label="Break-even" value={`$${breakevenPrice.toFixed(2)}`} isLast />
                <Text variant="caption2" style={{ lineHeight: 16, paddingTop: theme.spacing.p2, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: theme.colors.separator, color: theme.colors.quaternaryLabel }}>
                Options involve risk. You may lose the entire premium paid.
              </Text>
            </GlassCard>
          ) : null}

          {/* Review CTA */}
          {!isReviewing ? (
            <Pressable
              onPress={handleReview}
              style={[styles.reviewBtn, { backgroundColor: isBuy ? theme.colors.gain : theme.colors.loss }]}
              accessibilityRole="button"
              accessibilityLabel="Review order"
            >
              <Text variant="subheadSemiBold" style={{ color: theme.colors.accentButtonText }}>Review Order</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.accentButtonText} />
            </Pressable>
          ) : null}

          {/* Edit CTA */}
          {isReviewing ? (
            <Pressable onPress={handleEdit} style={styles.editBtn} accessibilityRole="button" accessibilityLabel="Edit order">
              <Ionicons name="arrow-back" size={16} color={theme.colors.accent} />
              <Text variant="subheadSemiBold" style={{ color: theme.colors.accent }}>Edit Order</Text>
            </Pressable>
          ) : null}

          {/* Swipe to Submit */}
          {isReviewing ? (
            <View style={styles.swipeContainer}>
              <SwipeToConfirmButton text={swipeText} onConfirm={handlePlaceOrder} variant={isBuy ? 'buy' : 'sell'} />
            </View>
          ) : null}

          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Pressable>
    </Pressable>
  );
}

TradeExecutionSheetLayoutComponent.displayName = 'TradeExecutionSheetLayout';
export const TradeExecutionSheetLayout = memo(TradeExecutionSheetLayoutComponent);

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create((theme) => ({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: theme.colors.secondaryBackground,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
    maxHeight: '95%',
    overflow: 'hidden',
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.separator,
    alignSelf: 'center',
    marginTop: theme.spacing.p2,
    marginBottom: theme.spacing.p1,
  },
  stickyHeader: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
    paddingHorizontal: theme.spacing.p4,
    paddingBottom: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingTop: theme.spacing.p1,
  },
  headerSymbol: {
    gap: theme.spacing.p0_5,
  },
  closeBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionSelectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
  },
  actionGroup: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: theme.radii.md,
    overflow: 'hidden',
    backgroundColor: theme.colors.tertiaryBackground,
  },
  actionTab: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 40,
  },
  actionDivider: {
    width: 1,
    height: 40,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.p4,
    paddingTop: theme.spacing.p3,
    gap: theme.spacing.p3,
  },
  contractHeaderContainer: {
    gap: theme.spacing.p1,
    paddingVertical: theme.spacing.p2,
  },
  contractIdentifierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    flexWrap: 'wrap',
  },
  contractTypeBadge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p0_5,
    borderRadius: theme.radii.sm,
  },
  contractMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    flexWrap: 'wrap',
  },
  itmBadge: {
    paddingHorizontal: theme.spacing.p1,
    paddingVertical: 1,
    borderRadius: theme.radii.xs,
  },
  bidAskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.p3,
    borderRadius: theme.radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
    backgroundColor: theme.colors.tertiaryBackground,
  },
  bidAskCol: {
    flex: 1,
    gap: theme.spacing.p1,
  },
  bidAskColRight: {
    flex: 1,
    alignItems: 'flex-end',
    gap: theme.spacing.p1,
  },
  bidAskMidCol: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p0_5,
  },
  positionRow: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  positionTab: {
    flex: 1,
    paddingVertical: theme.spacing.p2,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    borderWidth: 1,
    minHeight: 40,
  },
  section: {
    padding: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  sectionNoPad: {
    paddingTop: theme.spacing.p3,
    gap: theme.spacing.p1,
  },
  sectionLabel: {
    paddingHorizontal: theme.spacing.p3,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.tertiaryBackground,
    borderRadius: theme.radii.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  stepperBtn: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p0_5,
    paddingVertical: theme.spacing.p2,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  contractQtyValue: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.p0_5,
    paddingVertical: theme.spacing.p2,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.separator,
  },
  riskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
  },
  priceInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p3,
  },
  priceInputLeft: {
    flex: 1,
    gap: theme.spacing.p0_5,
  },
  priceButtons: {
    gap: theme.spacing.p1,
  },
  priceStepBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p1,
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p1,
    borderRadius: theme.radii.sm,
    borderWidth: 1,
  },
  pricePresets: {
    flexDirection: 'row',
    gap: theme.spacing.p2,
  },
  pricePresetBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: theme.spacing.p2,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    gap: theme.spacing.p0_5,
  },
  reviewCard: {
    padding: theme.spacing.p3,
    gap: theme.spacing.p2,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingBottom: theme.spacing.p2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.separator,
  },
  reviewContractLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.p2,
    paddingBottom: theme.spacing.p2,
    marginBottom: theme.spacing.p1,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  reviewSideBadge: {
    paddingHorizontal: theme.spacing.p2,
    paddingVertical: theme.spacing.p0_5,
    borderRadius: theme.radii.sm,
  },
  riskDisclaimer: {
    lineHeight: 16,
    paddingTop: theme.spacing.p2,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  reviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p3,
    borderRadius: theme.radii.md,
    minHeight: 52,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.p2,
    paddingVertical: theme.spacing.p2,
  },
  swipeContainer: {
    paddingTop: theme.spacing.p1,
  },
  postCenter: {
    alignItems: 'center',
    paddingHorizontal: theme.spacing.p5,
    paddingVertical: theme.spacing.p8,
    gap: theme.spacing.p3,
  },
  postIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  postTitle: {
    textAlign: 'center',
    marginTop: theme.spacing.p1,
  },
  postActionRow: {
    flexDirection: 'row',
    gap: theme.spacing.p3,
    marginTop: theme.spacing.p4,
    width: '100%',
  },
  postSecondaryBtn: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    borderWidth: 1,
    minHeight: 48,
  },
  postPrimaryBtn: {
    flex: 1,
    paddingVertical: theme.spacing.p3,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radii.md,
    minHeight: 48,
  },
  bottomSpacer: {
    height: theme.spacing.p8,
  },
}));
