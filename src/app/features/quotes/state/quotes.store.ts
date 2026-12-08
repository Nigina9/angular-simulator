import { computed, inject } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { initialQuotesState } from './quotes.state';
import { QuotesApiService } from '../quotes-api.service';
import { IQuote } from '../interfaces/IQuote';
import { QuotesFilter } from '../enams/QuotesFilter';
import { withRequestStatus } from './with-request-status.feature';
import { IQuotesResponse } from '../interfaces/IQuotesResponse';

export const QuotesStore = signalStore(
  withState(initialQuotesState),
  withRequestStatus(),

  withComputed((store) => ({
    favoritesCount: computed(() => store.favorites().length),
    authorsCount: computed(() => new Set(store.quotes().map((quote) => quote.author)).size),
    favoriteIds: computed(() => new Set(store.favorites().map((quote) => quote.id))),
    filteredQuotes: computed(() =>store.filter() === QuotesFilter.FAVORITES ? store.favorites() : store.quotes()),
  })),

  withMethods((store) => {
    const quotesApiService = inject(QuotesApiService);

    return {
      loadQuotes: (): void => {
        store.setLoading();
        quotesApiService.getQuotes().subscribe({
          next: (response: IQuotesResponse) => {
            patchState(store, { quotes: response.quotes });
            store.setLoaded();
          },
          error: () => {
            store.setError('Failed to load quotes');
          },
        });
      },

      toggleFavorite: (quote: IQuote): void => {
        const isFavorite = store.favorites().some((favorite) => favorite.id === quote.id);

        patchState(store, {
          favorites: isFavorite
            ? store.favorites().filter((favorite) => favorite.id !== quote.id)
            : [...store.favorites(), quote],
        });
      },

      setFilter: (filter: QuotesFilter): void => {
        patchState(store, { filter });
      },

      showRandomQuote: (): void => {
        const quotes: IQuote[] = store.quotes();
        if (!quotes.length) {
          return;
        }
        const randomQuote: IQuote = quotes[Math.floor(Math.random() * quotes.length)];
        patchState(store, { randomQuote });
      },
    };
  })
);
