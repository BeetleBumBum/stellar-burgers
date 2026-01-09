import { describe, expect, test } from '@jest/globals';
import { TOrder } from '../src/utils/types';
import {
  createOrder,
  fetchOrderByNumber,
  orderSlice,
  TOrderState
} from '../src/services/slices/orderSlice';

const { actions, reducer } = orderSlice;

// Тестовый заказ
const testOrder1: TOrder = {
  _id: '1',
  status: 'done',
  name: 'testOrder_1',
  createdAt: '2026-01-01',
  updatedAt: '2026-01-01',
  number: 1,
  ingredients: ['ingredient-1', 'ingredient-2']
};

describe('Тесты для orderSlice', () => {
  test('Тестируем начальное состояние', () => {
    const initialState: TOrderState = reducer(undefined, {
      type: 'UNKNOWN_ACTION'
    });
    expect(initialState).toEqual({
      currentOrder: null,
      loading: false,
      error: null
    });
  });

  describe('Тест для синхронных редьюсеров', () => {
    test('Тест для clearOrder', () => {
      const state: TOrderState = {
        currentOrder: testOrder1,
        loading: false,
        error: 'Тестовая ошибка'
      };

      const action = actions.clearOrder();
      const newState: TOrderState = reducer(state, action);

      expect(newState.currentOrder).toBe(null);
      expect(newState.error).toBe(null);
      expect(newState.loading).toBe(false);
    });
  });

  describe('Тесты для асинхронных редьюсеров', () => {
    const thunks = [
      {
        name: 'createOrder',
        pending: { type: createOrder.pending.type },
        fulfilled: { type: createOrder.fulfilled.type, payload: testOrder1 },
        rejected: { type: createOrder.rejected.type }
      },
      {
        name: 'fetchOrderByNumber',
        pending: { type: fetchOrderByNumber.pending.type },
        fulfilled: {
          type: fetchOrderByNumber.fulfilled.type,
          payload: testOrder1
        },
        rejected: { type: fetchOrderByNumber.rejected.type }
      }
    ];

    thunks.forEach(({ name, pending, fulfilled, rejected }) => {
      describe(`Тесты для ${name}`, () => {
        test(`${name}.pending`, () => {
          const state: TOrderState = orderSlice.getInitialState();
          const newState: TOrderState = reducer(state, pending);

          expect(newState.error).toBe(null);
          expect(newState.loading).toBe(true);
        });

        test(`${name}.fulfilled`, () => {
          const state: TOrderState = {
            ...orderSlice.getInitialState(),
            loading: true,
            error: 'Тестовая ошибка'
          };

          const newState: TOrderState = reducer(state, fulfilled);

          expect(newState.currentOrder).toEqual(testOrder1);
          expect(newState.error).toBe(null);
          expect(newState.loading).toBe(false);
        });

        test(`${name}.rejected`, () => {
          const state: TOrderState = {
            ...orderSlice.getInitialState(),
            loading: true
          };

          const errorMessage = 'Ошибка сети';
          const newState: TOrderState = reducer(state, {
            ...rejected,
            error: { message: errorMessage }
          });

          expect(newState.error).toBe(errorMessage);
          expect(newState.loading).toBe(false);
        });
      });
    });
  });
});
