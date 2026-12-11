import { Component, inject, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { QuotesStore } from '../state/quotes.store';
import { QuotesFilter } from '../enams/QuotesFilter';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-quotes',
  imports: [TranslatePipe],
  providers: [QuotesStore],
  templateUrl: './quotes.component.html',
  styleUrl: './quotes.component.scss',
})
export class QuotesComponent implements OnInit {

  readonly store: InstanceType<typeof QuotesStore> = inject(QuotesStore);
  readonly QuotesFilter: typeof QuotesFilter = QuotesFilter;
  languageService: LanguageService = inject(LanguageService);

  ngOnInit(): void {
    this.store.loadQuotes();
  }

}
