export interface SMAResult {
  value: number;
  period: number;
}

export type EMAResult = SMAResult;

export interface RSIResult {
  value: number;
  period: number;
}

export interface MACDResult {
  macd: number;
  signal: number;
  histogram: number;
}

export interface BollingerBandsResult {
  upper: number;
  middle: number;
  lower: number;
}

// IndicatorData is the canonical type from chartTypes.ts
import type { IndicatorData } from './chartTypes';
export type { IndicatorData } from './chartTypes';

export type IndicatorType = 'sma' | 'ema' | 'rsi' | 'macd' | 'bollinger';

export interface IndicatorConfig {
  type: IndicatorType;
  period?: number;
  color?: string;
  enabled?: boolean;
}

export function calculateSMA(data: number[], period: number): number[] {
  if (data.length < period) {
    return [];
  }

  const sma: number[] = [];

  for (let i = period - 1; i < data.length; i++) {
    let sum = 0;
    for (let j = 0; j < period; j++) {
      const value = data[i - j];
      if (value !== undefined && value !== null) {
        sum += value;
      }
    }
    sma.push(sum / period);
  }

  return sma;
}

export function calculateEMA(data: number[], period: number): number[] {
  if (data.length < period) {
    return [];
  }

  const ema: number[] = [];
  const multiplier = 2 / (period + 1);

  let sum = 0;
  for (let i = 0; i < period; i++) {
    const value = data[i];
    if (value !== undefined && value !== null) {
      sum += value;
    }
  }
  ema.push(sum / period);

  for (let i = period; i < data.length; i++) {
    const value = data[i];
    const prevEMA = ema[ema.length - 1];
    if (value !== undefined && value !== null && prevEMA !== undefined) {
      const currentEMA = (value - prevEMA) * multiplier + prevEMA;
      ema.push(currentEMA);
    }
  }

  return ema;
}

export function calculateRSI(data: number[], period: number = 14): number[] {
  if (data.length < period + 1) {
    return [];
  }

  const rsi: number[] = [];
  let gains = 0;
  let losses = 0;

  for (let i = 1; i <= period; i++) {
    const current = data[i];
    const prev = data[i - 1];
    if (current !== undefined && current !== null && prev !== undefined && prev !== null) {
      const change = current - prev;
      if (change > 0) {
        gains += change;
      } else {
        losses -= change;
      }
    }
  }

  let avgGain = gains / period;
  let avgLoss = losses / period;

  const firstRSI = 100 - 100 / (1 + avgGain / (avgLoss === 0 ? 1 : avgLoss));
  rsi.push(firstRSI);

  for (let i = period + 1; i < data.length; i++) {
    const current = data[i];
    const prev = data[i - 1];
    if (current === undefined || current === null || prev === undefined || prev === null) {
      continue;
    }

    const change = current - prev;

    if (change > 0) {
      avgGain = (avgGain * (period - 1) + change) / period;
      avgLoss = (avgLoss * (period - 1)) / period;
    } else {
      avgGain = (avgGain * (period - 1)) / period;
      avgLoss = (avgLoss * (period - 1) - change) / period;
    }

    const rsiValue = 100 - 100 / (1 + avgGain / (avgLoss === 0 ? 1 : avgLoss));
    rsi.push(rsiValue);
  }

  return rsi;
}

export function calculateMACD(
  data: number[],
  fastPeriod: number = 12,
  slowPeriod: number = 26,
  signalPeriod: number = 9,
): MACDResult[] {
  if (data.length < slowPeriod) {
    return [];
  }

  const fastEMA = calculateEMA(data, fastPeriod);
  const slowEMA = calculateEMA(data, slowPeriod);

  const macdLine: number[] = [];

  const startIndex = slowPeriod - fastPeriod;
  for (let i = 0; i < slowEMA.length; i++) {
    const fastVal = fastEMA[i + startIndex];
    const slowVal = slowEMA[i];
    if (fastVal !== undefined && fastVal !== null && slowVal !== undefined && slowVal !== null) {
      macdLine.push(fastVal - slowVal);
    }
  }

  const signalLine = calculateEMA(macdLine, signalPeriod);

  const macdResults: MACDResult[] = [];

  for (let i = 0; i < macdLine.length; i++) {
    const macdVal = macdLine[i];
    const signalVal = signalLine[i];
    if (macdVal !== undefined && macdVal !== null) {
      macdResults.push({
        macd: macdVal,
        signal: signalVal ?? macdVal,
        histogram: macdVal - (signalVal ?? macdVal),
      });
    }
  }

  return macdResults;
}

export function calculateBollingerBands(
  data: number[],
  period: number = 20,
  stdDevMultiplier: number = 2,
): BollingerBandsResult[] {
  if (data.length < period) {
    return [];
  }

  const sma = calculateSMA(data, period);
  const bands: BollingerBandsResult[] = [];

  for (let i = 0; i < sma.length; i++) {
    const startIndex = i;
    const endIndex = i + period - 1;
    const smaVal = sma[i];

    if (smaVal === undefined || smaVal === null) {
      continue;
    }

    let sum = 0;
    for (let j = startIndex; j <= endIndex; j++) {
      const val = data[j];
      if (val !== undefined && val !== null) {
        const diff = val - smaVal;
        sum += diff * diff;
      }
    }

    const stdDev = Math.sqrt(sum / period);

    bands.push({
      upper: smaVal + stdDevMultiplier * stdDev,
      middle: smaVal,
      lower: smaVal - stdDevMultiplier * stdDev,
    });
  }

  return bands;
}

export function calculateIndicator(
  data: number[],
  config: IndicatorConfig,
): number[] | MACDResult[] | BollingerBandsResult[] {
  const period = config.period ?? 14;

  switch (config.type) {
    case 'sma':
      return calculateSMA(data, period);
    case 'ema':
      return calculateEMA(data, period);
    case 'rsi':
      return calculateRSI(data, period);
    case 'macd':
      return calculateMACD(data);
    case 'bollinger':
      return calculateBollingerBands(data, period);
    default:
      return [];
  }
}

export function calculateAllIndicators(data: number[], configs: IndicatorConfig[]): IndicatorData {
  const result: IndicatorData = {};

  for (const config of configs) {
    if (!config.enabled) {
      continue;
    }

    switch (config.type) {
      case 'sma':
        result.sma = calculateSMA(data, config.period ?? 20);
        break;
      case 'ema':
        result.ema = calculateEMA(data, config.period ?? 12);
        break;
      case 'rsi':
        result.rsi = calculateRSI(data, config.period ?? 14);
        break;
      case 'macd':
        result.macd = calculateMACD(data);
        break;
      case 'bollinger':
        result.bollingerBands = calculateBollingerBands(data, config.period ?? 20);
        break;
    }
  }

  return result;
}
