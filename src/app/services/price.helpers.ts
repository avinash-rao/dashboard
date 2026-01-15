import { Observable, of } from "rxjs";
import { auditTime } from "rxjs/operators";
import { CoinPrice } from "./price.service";

export const SYMBOLS = [
  "BTC",
  "ETH",
  "SOL",
  "ADA",
  "XRP",
  "DOT",
  "BNB",
  "AVAX",
];

export function generateSeed(): CoinPrice[] {
  const now = Date.now();
  return SYMBOLS.map((s, i) => ({
    symbol: s,
    price: 100 + i * 10 + Math.random() * 20,
    change: (Math.random() - 0.5) * 2,
    ts: now,
  }));
}

export function generateBatch(currentPrices: CoinPrice[]): CoinPrice[] {
  const now = Date.now();
  return currentPrices.map((p: CoinPrice) => ({
    ...p,
    price: +(p.price * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2),
    change: +(p.change + (Math.random() - 0.5) * 0.2).toFixed(2),
    ts: now,
  }));
}

export function fakeSearch(term: string): Observable<string[]> {
  const lower = term.toLowerCase();
  const results = SYMBOLS.filter((s) => s.toLowerCase().includes(lower));
  // Randomly throw to test catchError resilience
  if (Math.random() < 0.05) {
    return new Observable<string[]>((obs) => {
      setTimeout(() => obs.error(new Error("Random search failure")), 200);
    });
  }
  return of(results).pipe(auditTime(200));
}
