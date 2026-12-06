import { createReducer, on } from '@ngrx/store';
import { initalRecipesState } from './recipes.state';
import { recipesActions } from './recipes.actions';
import { IRecipesState } from '../interfaces/IRecipesState';

export const recipesReducer = createReducer(
  initalRecipesState,
  on(recipesActions.loadRecipes, (state: IRecipesState): IRecipesState => ({
    ...state,
    loading: true,
    error: null
  })),
    on(recipesActions.loadRecipesSuccess, (state: IRecipesState, { recipes }): IRecipesState => ({
    ...state,
    recipes,
    loading: false,
    error: null
  })),
  on(recipesActions.loadRecipesFailure, (state: IRecipesState, { error }): IRecipesState => ({
    ...state,
    error,
    loading: false,
  }))
);
