import { describe, expect, test } from '@jest/globals';
import { TOrder } from '../src/utils/types';
import {
  fetchOrders,
  profileFeedSlice,
  ProfileFeedState
} from '../src/services/slices/profileFeedSlice';

const { actions, reducer } = profileFeedSlice;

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

const testOrder2: TOrder = {
  _id: '2',
  status: 'pending',
  name: 'testOrder_2',
  createdAt: '2026-01-01',
  updatedAt: '2026-01-01',
  number: 2,
  ingredients: ['ingredient-3', 'ingredient-4']
};

describe('Тесты для profileFeedSlice', () => {
  test('Тестируем начальное состояние', () => {
    const initialState: ProfileFeedState = reducer(undefined, {
      type: 'UNKNOWN_ACTION'
    });
    expect(initialState).toEqual({
      orders: [],
      loading: false,
      error: null
    });
  });

  describe('Тесты для синхронных редьюсеров', () => {
    test('Тест для clearOrders', () => {
      const state: ProfileFeedState = {
        ...profileFeedSlice.getInitialState(),
        orders: [testOrder1, testOrder2]
      };

      const action = actions.clearOrders();
      const newState: ProfileFeedState = reducer(state, action);

      expect(newState.orders).toEqual([]);
      expect(newState.error).toBe(null);
      expect(newState.loading).toBe(false);
    });
  });

  describe('Тесты для асинхронных редьюсеров', () => {
    test('Тест для pending', () => {
      const initialState: ProfileFeedState = profileFeedSlice.getInitialState();
      const pending = { type: fetchOrders.pending.type };
      const newState: ProfileFeedState = reducer(initialState, pending);

      expect(newState.loading).toBe(true);
      expect(newState.error).toBe(initialState.error);
      expect(newState.orders).toEqual(initialState.orders);
    });

    test('Тест для fulfilled', () => {
      const state: ProfileFeedState = {
        ...profileFeedSlice.getInitialState(),
        loading: true,
        error: 'Тестовая ошибка'
      };

      const fulfilled = {
        type: fetchOrders.fulfilled.type,
        payload: [testOrder1, testOrder2]
      };

      const newState: ProfileFeedState = reducer(state, fulfilled);

      expect(newState.orders).toEqual([testOrder1, testOrder2]);
      expect(newState.error).toBe(null);
      expect(newState.loading).toBe(false);
    });

    test('Тест для rejected', () => {
      const state: ProfileFeedState = {
        ...profileFeedSlice.getInitialState(),
        loading: true
      };

      const errorMessage = 'Ошибка сети';
      const rejected = {
        type: fetchOrders.rejected.type,
        error: { message: errorMessage }
      };

      const newState: ProfileFeedState = reducer(state, rejected);

      expect(newState.loading).toBe(false);
      expect(newState.error).toBe(errorMessage);
      expect(newState.orders).toEqual([]);
    });
  });
});
