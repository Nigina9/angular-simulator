import { Component, inject, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectError, selectLoading, selectRecipes } from '../state/recipes.selectors';
import { Observable } from 'rxjs';
import { IRecipe } from '../interfaces/IRecipe';
import { recipesActions } from '../state/recipes.actions';
import { AsyncPipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-recipes',
  imports: [AsyncPipe, TranslatePipe],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.scss',
})
export class RecipesComponent implements OnInit {

  private store: Store = inject(Store);
  languageService: LanguageService = inject(LanguageService);

  recipes$: Observable<IRecipe[]> = this.store.select(selectRecipes);
  loading$: Observable<boolean> = this.store.select(selectLoading);
  error$: Observable<string | null> = this.store.select(selectError);

  ngOnInit(): void {
    this.store.dispatch(recipesActions.loadRecipes());
  }

  reloadRecipes(): void {
    this.store.dispatch(recipesActions.loadRecipes());
  }

}
