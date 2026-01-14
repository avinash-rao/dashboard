import { CoinPrice } from "../services/price.service";
import { TradeResult } from "../services/payment.provider";

export interface MarketState {
  prices: CoinPrice[];
  searchTerm: string;
  searchResults: string[];
  trading: boolean;
  lastTrade: TradeResult | null;
}
