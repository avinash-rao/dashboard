import { Injectable, inject } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { PriceService } from "../services/price.service";
import { CryptoPaymentService } from "../services/crypto-payment.service";
import {
  loadPricesBatch,
  setSearchTerm,
  searchResultsLoaded,
  tradeFailure,
  tradeRequest,
  tradeSuccess,
} from "./market.actions";
import { catchError, exhaustMap, map, of, switchMap } from "rxjs";

@Injectable()
export class MarketEffects {
  private actions$ = inject(Actions);
  private priceService = inject(PriceService);
  private payments = inject(CryptoPaymentService);

  // Stream live price batches into store
  prices$ = createEffect(() =>
    this.priceService.prices$.pipe(map((prices: any) => loadPricesBatch({ prices })))
  );

  // Search coins via service with inner catchError; outer catch maps to empty
  search$ = createEffect(() =>
    this.actions$.pipe(
      ofType(setSearchTerm),
      switchMap(({ term }) =>
        this.priceService.searchCoins(of(term)).pipe(
          map((results: any) => searchResultsLoaded({ results })),
          catchError(() => of(searchResultsLoaded({ results: [] })))
        )
      )
    )
  );

  // Trade requests are executed via exhaustMap to prevent concurrency per stream
  trade$ = createEffect(() =>
    this.actions$.pipe(
      ofType(tradeRequest),
      exhaustMap(({ symbol, side, quantity }) =>
        this.payments.executeTrade({ symbol, side, quantity }).pipe(
          map((result: any) => tradeSuccess({ result })),
          catchError((error) => of(tradeFailure({ error })))
        )
      )
    )
  );
}
