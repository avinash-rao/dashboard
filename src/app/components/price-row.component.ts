import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CoinPrice } from "../services/price.service";

@Component({
  selector: "app-price-row",
  standalone: true,
  imports: [CommonModule],
  template: `
    <tr>
      <td>{{ item.symbol }}</td>
      <td>{{ item.price | number : "1.2-2" }}</td>
      <td>
        <span
          class="badge"
          [class.up]="item.change >= 0"
          [class.down]="item.change < 0"
        >
          {{ item.change | number : "1.2-2" }}%
        </span>
      </td>
    </tr>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceRowComponent {
  @Input({ required: true }) item!: CoinPrice;
}
