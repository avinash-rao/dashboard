import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceRowComponent } from './price-row.component';
import { CoinPrice } from '../services/price.service';

@Component({
  selector: 'app-price-table',
  standalone: true,
  imports: [CommonModule, PriceRowComponent],
  template: `
    <table class="table" aria-label="Market Prices">
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Price</th>
          <th>Change</th>
        </tr>
      </thead>
      <tbody>
        @for (item of items; track trackBySymbol) {
          <app-price-row [item]="item" />
        }
      </tbody>
    </table>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PriceTableComponent {
  @Input({ required: true }) items: CoinPrice[] = [];

  trackBySymbol = (i: number, item: CoinPrice) => item.symbol;
}
