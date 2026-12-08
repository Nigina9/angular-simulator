import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IQuotesResponse } from './interfaces/IQuotesResponse';

@Injectable({
  providedIn: 'root',
})
export class QuotesApiService {

  private http: HttpClient = inject(HttpClient);
  private apiUrl: string = 'https://dummyjson.com/quotes';

  getQuotes(): Observable<IQuotesResponse> {
    return this.http.get<IQuotesResponse>(this.apiUrl);
  }

}
