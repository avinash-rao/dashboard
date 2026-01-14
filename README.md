# Crypto-Currency Trading Dashboard (Angular v17+)

Senior-level patterns: Standalone components, Signals, OnPush, @for/@if, RxJS batching via `auditTime`, `exhaustMap` for trade concurrency, DI abstraction with `PaymentProvider`.

## Quick Start

```bash
npm install
npm run start
```
Visit http://localhost:4200

## Structure
- `src/main.ts`: Bootstraps `MarketContainerComponent` with core providers.
- `src/app/services/price.service.ts`: Simulated websocket using `interval` + `auditTime`; stream bridged to Signal.
- `src/app/services/payment.provider.ts`: Abstract interface for payment execution.
- `src/app/services/crypto-payment.service.ts`: Concrete implementation provided at component level via `useClass`.
- `src/app/containers/market-container.component.ts`: Smart container; search with `switchMap+catchError`, trade with `exhaustMap`.
- `src/app/components/price-table.component.ts`: Dumb table; `@for` control flow and `trackBy`.
- `src/app/components/price-row.component.ts`: Dumb row; `OnPush` change detection.

## Notes
- All components use `ChangeDetectionStrategy.OnPush`.
- The new Angular control flow (`@for`, `@if`) is used.
- `searchCoins()` never terminates due to inner `catchError`.
- Trade concurrency is controlled by `exhaustMap`.
