import { inject, Injectable } from '@angular/core';
import { ApiRecipeService } from '../api-recipe.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { recipesActions } from './recipes.actions';
import { switchMap, map, catchError, of } from 'rxjs';
import { IRecipesResponse } from '../interfaces/IRecipesResponse';

@Injectable()
export class RecipesEffects {

  private actions$: Actions = inject(Actions);
  private recipeApi: ApiRecipeService = inject(ApiRecipeService);

  loadRecipes$ = createEffect(() => this.actions$.pipe(
    ofType(recipesActions.loadRecipes),
      switchMap(() => this.recipeApi.getRecipes().pipe(
        map((response: IRecipesResponse) =>
          recipesActions.loadRecipesSuccess({ recipes: response.recipes })
        ),
        catchError(() =>
          of(recipesActions.loadRecipesFailure({ error: 'Ошибка при загрузке рецептов' })))
        )
      )
    )
  );

}
