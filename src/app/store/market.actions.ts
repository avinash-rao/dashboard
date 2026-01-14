import { createAction, props } from "@ngrx/store";
import { CoinPrice } from "../services/price.service";
import { TradeRequest, TradeResult } from "../services/payment.provider";

export const loadPricesBatch = createAction(
  "[Market] Load Prices Batch",
  props<{ prices: CoinPrice[] }>()
);

export const setSearchTerm = createAction(
  "[Market] Set Search Term",
  props<{ term: string }>()
);

export const searchResultsLoaded = createAction(
  "[Market] Search Results Loaded",
  props<{ results: string[] }>()
);

export const tradeRequest = createAction(
  "[Market] Trade Request",
  props<TradeRequest>()
);

export const tradeSuccess = createAction(
  "[Market] Trade Success",
  props<{ result: TradeResult }>()
);

export const tradeFailure = createAction(
  "[Market] Trade Failure",
  props<{ error: unknown }>()
);
