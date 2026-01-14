import { Observable } from "rxjs";

export interface TradeRequest {
  symbol: string;
  side: "BUY" | "SELL";
  quantity: number;
}

export interface TradeResult {
  orderId: string;
  status: "FILLED" | "REJECTED" | "PENDING";
  filledQuantity: number;
  avgPrice?: number;
}

export abstract class PaymentProvider {
  abstract executeTrade(req: TradeRequest): Observable<TradeResult>;
}
