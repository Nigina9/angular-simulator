import { IQuote } from "./IQuote";

export interface IQuotesState {
  quotes: IQuote[];
  favorites: IQuote[];
  filter: 'all' | 'favorites';
  randomQuote: IQuote | null;
}
