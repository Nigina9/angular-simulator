import { IQuote } from "./IQuote";
import { QuotesFilter } from "../enams/QuotesFilter";

export interface IQuotesState {
  quotes: IQuote[];
  favorites: IQuote[];
  filter: QuotesFilter.ALL;
  randomQuote: IQuote | undefined;
}
