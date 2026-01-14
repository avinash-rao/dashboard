import { createReducer, on } from "@ngrx/store";
import { MarketState } from "./market.models";
import {
  loadPricesBatch,
  setSearchTerm,
  searchResultsLoaded,
  tradeRequest,
  tradeSuccess,
  tradeFailure,
} from "./market.actions";

export const initialState: MarketState = {
  prices: [],
  searchTerm: "",
  searchResults: [],
  trading: false,
  lastTrade: null,
};

export const marketReducer = createReducer(
  initialState,
  on(loadPricesBatch, (state, { prices }) => ({ ...state, prices })),
  on(setSearchTerm, (state, { term }) => ({ ...state, searchTerm: term })),
  on(searchResultsLoaded, (state, { results }) => ({
    ...state,
    searchResults: results,
  })),
  on(tradeRequest, (state) => ({ ...state, trading: true })),
  on(tradeSuccess, (state, { result }) => ({
    ...state,
    trading: false,
    lastTrade: result,
  })),
  on(tradeFailure, (state) => ({ ...state, trading: false }))
);
