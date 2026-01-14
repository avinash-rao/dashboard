import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { PriceService, CoinPrice } from "../services/price.service";
import { PaymentProvider } from "../services/payment.provider";
import { CryptoPaymentService } from "../services/crypto-payment.service";
import { PriceTableComponent } from "../components/price-table.component";
import { FormsModule } from "@angular/forms";
import { Store } from "@ngrx/store";
import { setSearchTerm, tradeRequest } from "../store/market.actions";
import {
  selectFilteredPrices,
  selectTrading,
  selectLastTrade,
  selectSearchResults,
} from "../store/market.selectors";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, FormsModule, PriceTableComponent],
  template: `
    <div class="container">
      <div class="card" style="margin-bottom:12px;">
        <h2>Crypto-Currency Trading Dashboard</h2>
        <div class="actions">
          <button (click)="onTrade('BTC', 'BUY')" [disabled]="trading()">
            Trade BTC (BUY)
          </button>
          <button (click)="onTrade('ETH', 'SELL')" [disabled]="trading()">
            Trade ETH (SELL)
          </button>
          @if (lastTrade()) {
          <span
            class="badge"
            [class.up]="lastTrade()?.status === 'FILLED'"
            [class.down]="lastTrade()?.status !== 'FILLED'"
          >
            Last Order: {{ lastTrade()?.orderId }} ({{ lastTrade()?.status }})
          </span>
          }
        </div>
      </div>

      <div class="card" style="margin-bottom:12px;">
        <input
          type="search"
          placeholder="Search coins (e.g., BTC)"
          [(ngModel)]="searchTerm"
          (ngModelChange)="onTerm($event)"
        />
        @if (searchResults().length === 0 && searchTerm.trim().length > 0) {
        <p>No results found.</p>
        } @if (searchResults().length > 0) {
        <p>Results: {{ searchResults().join(", ") }}</p>
        }
      </div>

      <div class="card">
        <app-price-table [items]="filteredPrices()" />
      </div>
    </div>
  `,
  providers: [
    { provide: PaymentProvider, useClass: CryptoPaymentService }, // component-level DI override
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MarketContainerComponent {
  private priceSvc = inject(PriceService);
  private store = inject(Store);

  // Local view state
  searchTerm: string = "";

  // Store-backed signals
  trading = this.store.selectSignal(selectTrading);
  lastTrade = this.store.selectSignal(selectLastTrade);

  // Prices via store selector (already filtered by search)
  prices = this.store.selectSignal(selectFilteredPrices);

  // Search results from store
  searchResults = this.store.selectSignal(selectSearchResults);

  // Alias for template usage
  filteredPrices = this.prices;

  constructor() {}

  onTerm(term: string) {
    this.store.dispatch(setSearchTerm({ term }));
  }

  onTrade(symbol: string, side: "BUY" | "SELL") {
    this.store.dispatch(tradeRequest({ symbol, side, quantity: 1 }));
  }

  // Cleanup if needed (Angular will auto-dispose standalone component subscriptions)
}
