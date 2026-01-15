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
import { generateSeed, generateBatch, fakeSearch } from "./price.helpers";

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
    map(() => generateBatch(this._pricesSig())),
    auditTime(500) // batch fast updates
  );

  // Public combined stream (manual pushes + simulated)
  prices$: Observable<CoinPrice[]> = merge(
    this.stream$,
    this.manualPrice$
  ).pipe(startWith(generateSeed()));

  // Convert stream to a signal for UI consumption
  // Convert stream to a signal for UI consumption using toSignal
  private _pricesSig = toSignal(this.prices$, {
    initialValue: generateSeed(),
  });

  constructor() {}

  pricesSig() {
    return this._pricesSig;
  }

  // Simulated coin search using switchMap with inner catchError
  searchCoins(term$: Observable<string>): Observable<string[]> {
    return term$.pipe(
      switchMap((term) =>
        fakeSearch(term).pipe(
          catchError(() => of<string[]>([])) // never die on errors
        )
      )
    );
  }
}
