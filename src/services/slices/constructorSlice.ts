import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TIngredient } from '@utils-types';

export interface ConstructorState {
  bun: TIngredient | null;
  ingredients: TIngredient[];
}

export const initialState: ConstructorState = {
  bun: null,
  ingredients: []
};

export const constructorSlice = createSlice({
  name: 'constructor',
  initialState,
  reducers: {
    addBun: (state, action: PayloadAction<TIngredient>) => {
      state.bun = action.payload;
    },
    addIngredient: (state, action: PayloadAction<TIngredient>) => {
      if (!Array.isArray(state.ingredients)) {
        state.ingredients = [];
      }
      state.ingredients = [...state.ingredients, action.payload];
    },
    removeIngredient: (state, action: PayloadAction<number>) => {
      if (Array.isArray(state.ingredients)) {
        const newIngredients = [...state.ingredients];
        newIngredients.splice(action.payload, 1);
        state.ingredients = newIngredients;
      }
    },
    moveIngredient: (
      state,
      action: PayloadAction<{ from: number; to: number }>
    ) => {
      if (Array.isArray(state.ingredients)) {
        const { from, to } = action.payload;
        const newIngredients = [...state.ingredients];
        const [movedItem] = newIngredients.splice(from, 1);
        newIngredients.splice(to, 0, movedItem);
        state.ingredients = newIngredients;
      }
    },
    clearConstructor: (state) => {
      state.bun = null;
      state.ingredients = [];
    }
  }
});

export const {
  addBun,
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor
} = constructorSlice.actions;
