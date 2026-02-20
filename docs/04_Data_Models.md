# AGRX Data Models

**Version:** 2.0
**Objective:** To provide a single source of truth for all TypeScript data structures used in the AGRX application.

---

## 1. User & Account Models

```typescript
// src/models/User.ts

export interface User {
  id: string;
  email: string;
  name: string;
  username: string;
  avatarUrl?: string;
  kycStatus: 'verified' | 'pending' | 'rejected' | 'none';
  createdAt: string;
}

export interface Account {
  id: string;
  userId: string;
  balance: number; // Total cash balance
  currency: 'EUR';
  portfolioValue: number; // Total value of all assets (stocks + options + futures value)
  buyingPower: number; // Cash available for trading
  totalPnl: number; // Total realized and unrealized profit/loss
  dailyPnl: number; // P&L for the current trading day
}
```

---

## 2. Trading & Asset Models

```typescript
// src/models/Asset.ts

export interface Stock {
  symbol: string; // e.g., 'OPAP'
  name: string; // e.g., 'OPAP S.A.'
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  volume: number;
}

export interface StockPosition {
  asset: Stock;
  quantity: number;
  averagePrice: number;
  currentValue: number;
  unrealizedPL: number;
  unrealizedPLPercent: number;
}

export interface Order {
  id: string;
  asset: Stock;
  type: 'market' | 'limit' | 'stop';
  side: 'buy' | 'sell';
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
  status: 'filled' | 'pending' | 'cancelled' | 'failed';
  filledQuantity?: number;
  filledPrice?: number;
  createdAt: string;
}
```

---

## 3. Derivatives Models

```typescript
// src/models/Derivatives.ts

export interface OptionContract {
  id: string;
  underlyingSymbol: string; // e.g., 'FTSE25'
  strikePrice: number;
  expirationDate: string;
  type: 'call' | 'put';
  bid: number;
  ask: number;
  last: number;
  volume: number;
  openInterest: number;
  iv: number; // Implied Volatility
  greeks: {
    delta: number;
    gamma: number;
    theta: number;
    vega: number;
  };
}

export interface OptionPosition {
  contract: OptionContract;
  quantity: number; // Can be negative for short positions
  averagePrice: number; // Average premium paid/received
  currentValue: number;
  unrealizedPL: number;
}

export interface FuturesContract {
  id: string;
  symbol: string; // e.g., 'FTSE25-MAR26'
  name: string;
  price: number;
  expiry: string;
  tickSize: number;
  multiplier: number;
  marginRequired: number;
}

export interface FuturesPosition {
  contract: FuturesContract;
  quantity: number; // Negative for short positions
  entryPrice: number;
  markPrice: number; // Current market price
  unrealizedPL: number;
  marginUsed: number;
  liquidationPrice: number;
}
```

---

## 4. Gamification & Social Models

```typescript
// src/models/Gamification.ts

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  icon: string; // Name of the icon to display
}

export interface LeaderboardEntry {
  user: Pick<User, 'id' | 'username' | 'avatarUrl'>; // Embed partial user object
  rank: number;
  value: number; // The value for the leaderboard (e.g., weekly P&L, trade count)
  isCurrentUser: boolean;
}

export interface CommunityPost {
  id: string;
  author: Pick<User, 'id' | 'username' | 'avatarUrl'>;
  content: string;
  taggedSymbol?: string; // e.g., '$OPAP'
  likes: number;
  comments: number;
  createdAt: string;
  isLikedByCurrentUser: boolean;
}
```
