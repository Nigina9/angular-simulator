import { createAction, createActionGroup, emptyProps, props } from '@ngrx/store';
import { IRecipe } from '../interfaces/IRecipe';

export const recipesActions = createActionGroup({
  source: 'Recipes',
  events: {
    'Load Recipes': emptyProps(),
    'Load Recipes Success': props<{ recipes: IRecipe[] }>(),
    'Load Recipes Failure': props<{ error: string }>(),
  }
});
