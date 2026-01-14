import { Injectable, signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { Observable, Subject, interval, merge, of } from "rxjs";
import {
  auditTime,
  map,
  startWith,
  switchMap,
  catchError,
} from "rxjs/operators";

export interface CoinPrice {
  symbol: string; // e.g., BTC, ETH
  price: number;
  change: number; // percentage change
  ts: number; // timestamp
}

@Injectable({ providedIn: "root" })
export class PriceService {
  private manualPrice$ = new Subject<CoinPrice[]>();

  // Simulated websocket: emits frequent small changes
  private stream$: Observable<CoinPrice[]> = interval(250).pipe(
    map(() => this.generateBatch()),
    auditTime(500) // batch fast updates
  );

  // Public combined stream (manual pushes + simulated)
  prices$: Observable<CoinPrice[]> = merge(
    this.stream$,
    this.manualPrice$
  ).pipe(startWith(this.generateSeed()));

  // Convert stream to a signal for UI consumption
  // Convert stream to a signal for UI consumption using toSignal
  private _pricesSig = toSignal(this.prices$, {
    initialValue: this.generateSeed(),
  });

  constructor() {}

  pricesSig() {
    return this._pricesSig;
  }

  // Simulated coin search using switchMap with inner catchError
  searchCoins(term$: Observable<string>): Observable<string[]> {
    return term$.pipe(
      switchMap((term) =>
        this.fakeSearch(term).pipe(
          catchError(() => of<string[]>([])) // never die on errors
        )
      )
    );
  }

  // --- Helpers ---
  private symbols = ["BTC", "ETH", "SOL", "ADA", "XRP", "DOT", "BNB", "AVAX"];

  private generateSeed(): CoinPrice[] {
    const now = Date.now();
    return this.symbols.map((s, i) => ({
      symbol: s,
      price: 100 + i * 10 + Math.random() * 20,
      change: (Math.random() - 0.5) * 2,
      ts: now,
    }));
  }

  private generateBatch(): CoinPrice[] {
    const now = Date.now();
    return this._pricesSig().map((p: CoinPrice) => ({
      ...p,
      price: +(p.price * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2),
      change: +(p.change + (Math.random() - 0.5) * 0.2).toFixed(2),
      ts: now,
    }));
  }

  private fakeSearch(term: string): Observable<string[]> {
    const lower = term.toLowerCase();
    const results = this.symbols.filter((s) => s.toLowerCase().includes(lower));
    // Randomly throw to test catchError resilience
    if (Math.random() < 0.05) {
      return new Observable<string[]>((obs) => {
        setTimeout(() => obs.error(new Error("Random search failure")), 200);
      });
    }
    return of(results).pipe(auditTime(200));
  }
}
