import { describe, expect, test } from '@jest/globals';
import { TIngredient } from '../src/utils/types';
import {
  constructorSlice,
  ConstructorState
} from '../src/services/slices/constructorSlice';

const { actions, reducer } = constructorSlice;

// Мокирование
jest.mock('uuid', () => ({
  v4: jest.fn(() => 'test-uuid')
}));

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

describe('Тест для constructorSlice', () => {
  test('Тест для начального состояния', () => {
    const initialState: ConstructorState = reducer(undefined, {
      type: 'UNKNOWN_ACTION'
    });
    expect(initialState).toEqual({
      bun: null,
      ingredients: []
    });
  });

  test('Тестируем правильную инициализацию', () => {
    const initialState: ConstructorState = constructorSlice.getInitialState();

    expect(initialState.bun).toEqual(null);
    expect(initialState.ingredients).toEqual([]);
  });

  describe('Тест для добавления ингредиентов', () => {
    test('Тест для addBun', () => {
      const initialState: ConstructorState = constructorSlice.getInitialState();
      const action = actions.addBun(testBun);
      const newState: ConstructorState = reducer(initialState, action);

      expect(newState.bun).toEqual(testBun);
      expect(newState.ingredients).toEqual(initialState.ingredients);
    });

    test('Тест для addIngredient', () => {
      const initialState: ConstructorState = constructorSlice.getInitialState();
      const action = actions.addIngredient(testIngredient);
      const newState: ConstructorState = reducer(initialState, action);

      expect(newState.ingredients).toHaveLength(1);
      expect(newState.ingredients[0]).toEqual({
        ...testIngredient,
        id: 'test-uuid'
      });
    });
  });

  describe('Тест для удаления ингредиента', () => {
    test('Тест для removeIngredient', () => {
      const state: ConstructorState = {
        bun: null,
        ingredients: [
          { ...testIngredient, id: '2' },
          { ...testIngredient, id: '3' }
        ]
      };

      const action = actions.removeIngredient(1);
      const newState: ConstructorState = reducer(state, action);

      expect(newState.ingredients).toHaveLength(1);
      expect(newState.ingredients[0].id).toBe('2');
    });

    test('Проверяем, что булка не удаляется', () => {
      const state: ConstructorState = {
        bun: testBun,
        ingredients: [
          { ...testIngredient, id: '2' },
          { ...testIngredient, id: '3' }
        ]
      };

      const action = actions.removeIngredient(0);
      const newState: ConstructorState = reducer(state, action);

      expect(newState.bun).toEqual(testBun);
      expect(newState.ingredients).toHaveLength(1);
      expect(newState.ingredients[0].id).toBe('3');
    });
  });

  describe('Тест для изменения порядка игредиентов в начинке', () => {
    test('Ингредиент меняет свою позицию', () => {
      const state: ConstructorState = {
        bun: null,
        ingredients: [
          { ...testIngredient, id: '2' },
          { ...testIngredient, id: '3' }
        ]
      };

      const action = actions.moveIngredient({ from: 0, to: 1 });
      const newState: ConstructorState = reducer(state, action);

      expect(newState.ingredients).toHaveLength(2);
      expect(newState.ingredients[0].id).toBe('3');
      expect(newState.ingredients[1].id).toBe('2');
    });

    test('Булка не меняет свою позицию', () => {
      const state: ConstructorState = {
        bun: testBun,
        ingredients: [
          { ...testIngredient, id: '2' },
          { ...testIngredient, id: '3' }
        ]
      };

      const action = actions.moveIngredient({ from: 0, to: 1 });
      const newState: ConstructorState = reducer(state, action);

      expect(newState.bun).toEqual(testBun);
      expect(newState.ingredients).toHaveLength(2);
    });
  });
});
