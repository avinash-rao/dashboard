import { bootstrapApplication } from "@angular/platform-browser";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { provideAnimations } from "@angular/platform-browser/animations";
import { provideZoneChangeDetection } from "@angular/core";
import { MarketContainerComponent } from "./app/containers/market-container.component";
import { provideStore } from "@ngrx/store";
import { marketReducer } from "./app/store/market.reducer";
import { provideEffects } from "@ngrx/effects";
import { MarketEffects } from "./app/store/market.effects";
import { provideStoreDevtools } from "@ngrx/store-devtools";

bootstrapApplication(MarketContainerComponent, {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(
      withInterceptors([
        // example: add headers or log requests if needed
      ])
    ),
    provideAnimations(),
    provideStore({ market: marketReducer }),
    provideEffects([MarketEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: false }),
  ],
}).catch((err) => console.error(err));
