import { createFeatureSelector, createSelector } from "@ngrx/store";
import { MarketState } from "./market.models";

export const selectMarket = createFeatureSelector<MarketState>("market");

export const selectPrices = createSelector(selectMarket, (s) => s.prices);
export const selectSearchTerm = createSelector(
  selectMarket,
  (s) => s.searchTerm
);
export const selectSearchResults = createSelector(
  selectMarket,
  (s) => s.searchResults
);
export const selectTrading = createSelector(selectMarket, (s) => s.trading);
export const selectLastTrade = createSelector(selectMarket, (s) => s.lastTrade);

export const selectFilteredPrices = createSelector(
  selectPrices,
  selectSearchTerm,
  selectSearchResults,
  (prices, term, results) => {
    if (!term?.trim()) return prices;
    if (!results?.length) return prices;
    const set = new Set(results);
    return prices.filter((p) => set.has(p.symbol));
  }
);
