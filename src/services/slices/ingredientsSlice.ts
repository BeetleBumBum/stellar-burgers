import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { TIngredient } from '../../utils/types';
import { getIngredientsApi } from '../../utils/burger-api';

export type TIngredientWithCount = TIngredient & {
  count?: number;
};

export const fetchIngredients = createAsyncThunk(
  'ingredients/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await getIngredientsApi();
      return data;
    } catch (error) {
      let errorMessage = 'Ошибка при загрузке ингредиентов';
      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
      return rejectWithValue(errorMessage);
    }
  }
);

export type TIngredientsState = {
  items: TIngredientWithCount[];
  loading: boolean;
  error: string | null;
};

export const initialState: TIngredientsState = {
  items: [],
  loading: false,
  error: null
};

export const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },

    increaseCount: (state, action: PayloadAction<string>) => {
      const ingredientId = action.payload;
      const ingredient = state.items.find((item) => item._id === ingredientId);

      if (ingredient) {
        if (ingredient.type === 'bun') {
          state.items.forEach((item) => {
            if (item.type === 'bun') {
              item.count = item._id === ingredientId ? 2 : 0;
            }
          });
        } else {
          ingredient.count = (ingredient.count || 0) + 1;
        }
      }
    },

    decreaseCount: (state, action: PayloadAction<string>) => {
      const ingredientId = action.payload;

      const newItems = [...state.items];
      const index = newItems.findIndex((item) => item._id === ingredientId);

      if (index !== -1) {
        const ingredient = newItems[index];
        const currentCount = ingredient.count || 0;

        const newCount =
          ingredient.type === 'bun' ? 0 : Math.max(0, currentCount - 1);

        newItems[index] = {
          ...ingredient,
          count: newCount
        };

        state.items = newItems;
      }
    },

    resetCounts: (state) => {
      state.items = state.items.map((item) => ({
        ...item,
        count: 0
      }));
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchIngredients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchIngredients.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.map((ingredient: TIngredient) => ({
          ...ingredient,
          count: 0
        }));
        state.error = null;
      })
      .addCase(fetchIngredients.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || 'Ошибка при загрузке ингредиентов';
      });
  }
});

export const { clearError, increaseCount, decreaseCount, resetCounts } =
  ingredientsSlice.actions;
