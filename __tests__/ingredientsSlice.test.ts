import { describe, expect, test } from '@jest/globals';
import {
  fetchIngredients,
  ingredientsSlice,
  TIngredientsState
} from '../src/services/slices/ingredientsSlice';
import { TIngredient } from '../src/utils/types';

const { reducer } = ingredientsSlice;

// Тестовая булка
const testBun: TIngredient = {
  _id: '1',
  name: 'Тестовая булка',
  type: 'bun',
  price: 10000,
  proteins: 10,
  fat: 20,
  carbohydrates: 30,
  calories: 40,
  image: 'https://example.com/bun1.png',
  image_mobile: 'https://example.com/bun-mobile1.png',
  image_large: 'https://example.com/bun-large1.png'
};

// Тестовый ингредиент
const testIngredient: TIngredient = {
  _id: '2',
  name: 'Тестовый ингредиент',
  type: 'main',
  price: 10000,
  proteins: 10,
  fat: 20,
  carbohydrates: 30,
  calories: 40,
  image: 'https://example.com/ingredient1.png',
  image_mobile: 'https://example.com/ingredient-mobile1.png',
  image_large: 'https://example.com/ingredient-large1.png'
};

describe('Тесты для ingredientsSlice', () => {
  test('Тест начального состояния', () => {
    const initialState: TIngredientsState = reducer(undefined, {
      type: 'UNKNOWN_ACTION'
    });
    expect(initialState).toEqual({
      items: [],
      loading: false,
      error: null
    });
  });

  describe('Тесты для асинхронных редьюсеров', () => {
    test('Тест для pending', () => {
      const initialState: TIngredientsState =
        ingredientsSlice.getInitialState();
      const pending = { type: fetchIngredients.pending.type };
      const newState: TIngredientsState = reducer(initialState, pending);

      expect(newState.loading).toBe(true);
      expect(newState.error).toBe(initialState.error);
      expect(newState.items).toEqual(initialState.items);
    });

    test('Тест для fulfilled', () => {
      const state: TIngredientsState = {
        ...ingredientsSlice.getInitialState(),
        loading: true,
        error: 'Тестовая ошибка'
      };

      const fulfilled = {
        type: fetchIngredients.fulfilled.type,
        payload: [testBun, testIngredient]
      };

      const newState: TIngredientsState = reducer(state, fulfilled);

      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(null);
      expect(newState.items).toEqual([
        { ...testBun, count: 0 },
        { ...testIngredient, count: 0 }
      ]);
    });

    test('Тест для rejected', () => {
      const state: TIngredientsState = {
        ...ingredientsSlice.getInitialState(),
        loading: true
      };

      const errorMessage = 'Ошибка сети';
      const rejected = {
        type: fetchIngredients.rejected.type,
        payload: errorMessage
      };

      const newState: TIngredientsState = reducer(state, rejected);

      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(errorMessage);
      expect(newState.items).toEqual([]);
    });
  });
});
