import { Injectable } from "@angular/core";
import { Observable, of, delay, map } from "rxjs";
import { PaymentProvider, TradeRequest, TradeResult } from "./payment.provider";

@Injectable({ providedIn: "root" })
export class CryptoPaymentService implements PaymentProvider {
  executeTrade(req: TradeRequest): Observable<TradeResult> {
    // Simulate API latency and simple fill logic
    return of(req).pipe(
      delay(1200),
      map((r) => ({
        orderId: Math.random().toString(36).slice(2),
        status: "FILLED",
        filledQuantity: r.quantity,
        avgPrice: 100 + Math.random() * 50,
      }))
    );
  }
}
