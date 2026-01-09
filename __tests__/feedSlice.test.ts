import { describe, expect, test } from '@jest/globals';
import { TOrder, TOrdersData } from '../src/utils/types';
import { feedSlice, fetchFeeds } from '../src/services/slices/feedSlice';

const { actions, reducer } = feedSlice;

type TestFeedState = {
  orders: TOrder[];
  total: number;
  totalToday: number;
  isLoading: boolean;
  error: string | null;
};

// Мокирование
jest.mock('@api', () => ({
  getFeedsApi: jest.fn()
}));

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

// Тестовые данные заказов
const testOrdersData: TOrdersData = {
  orders: [testOrder1, testOrder2],
  total: 500,
  totalToday: 20
};

describe('Тесты для feedSlice', () => {
  test('Тестируем начальное состояние', () => {
    const initialState = reducer(undefined, { type: 'UNKNOWN_ACTION' });
    expect(initialState).toEqual({
      orders: [],
      total: 0,
      totalToday: 0,
      isLoading: false,
      error: null
    });
  });
});

describe('Тесты для редьюсеров', () => {
  test('Тест для addNewOrder', () => {
    const initialState = feedSlice.getInitialState() as TestFeedState;
    const state: TestFeedState = {
      ...initialState,
      orders: [testOrder1],
      totalToday: 1
    };

    const action = actions.addNewOrder(testOrder2);
    const newState = reducer(state, action) as TestFeedState;

    expect(newState.orders).toHaveLength(2);
    expect(newState.totalToday).toBe(2);
  });

  test('Тест для clearError', () => {
    const state = {
      ...feedSlice.getInitialState(),
      error: 'Тестовая ошибка'
    } as TestFeedState;

    const action = actions.clearError();
    const newState = reducer(state, action) as TestFeedState;

    expect(newState.error).toBe(null);
    expect(newState.orders).toEqual([]);
    expect(newState.isLoading).toBe(false);
  });

  test('Тест для resetFeed', () => {
    const state = {
      ...feedSlice.getInitialState(),
      orders: [testOrder1, testOrder2],
      total: 500,
      totalToday: 20,
      isLoading: true,
      error: 'Тестовая ошибка'
    } as TestFeedState;

    const action = actions.resetFeed();
    const newState = reducer(state, action) as TestFeedState;

    expect(newState).toEqual(feedSlice.getInitialState());
  });
});

describe('Тесты для асинхронных редьюсеров', () => {
  test('Тест для pending', () => {
    const initialState = feedSlice.getInitialState() as TestFeedState;
    const pending = { type: fetchFeeds.pending.type };
    const newState = reducer(initialState, pending) as TestFeedState;

    expect(newState.isLoading).toBe(true);
    expect(newState.error).toBe(initialState.error);
    expect(newState.orders).toEqual(initialState.orders);
  });

  test('Тест для fulfilled', () => {
    const state = {
      ...feedSlice.getInitialState(),
      isLoading: true,
      error: 'Тестовая ошибка'
    } as TestFeedState;

    const fulfilled = {
      type: fetchFeeds.fulfilled.type,
      payload: testOrdersData
    };

    const newState = reducer(state, fulfilled) as TestFeedState;

    expect(newState.isLoading).toBe(false);
    expect(newState.error).toBe(null);
    expect(newState.orders).toEqual(testOrdersData.orders);
    expect(newState.total).toBe(testOrdersData.total);
    expect(newState.totalToday).toBe(testOrdersData.totalToday);
  });

  test('Тест для rejected', () => {
    const state = {
      ...feedSlice.getInitialState(),
      isLoading: true
    } as TestFeedState;

    const errorMessage = 'Ошибка сети';
    const rejected = {
      type: fetchFeeds.rejected.type,
      error: { message: errorMessage }
    };

    const newState = reducer(state, rejected) as TestFeedState;

    expect(newState.isLoading).toBe(false);
    expect(newState.error).toBe(errorMessage);
    expect(newState.orders).toEqual([]);
    expect(newState.total).toBe(0);
  });
});
