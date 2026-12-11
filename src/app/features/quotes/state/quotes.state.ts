import { IQuotesState } from "../interfaces/IQuotesState";
import { QuotesFilter } from "../enams/QuotesFilter";

export const initialQuotesState: IQuotesState = {
  quotes: [],
  favorites: [],
  filter: QuotesFilter.ALL,
  randomQuote: undefined
}
