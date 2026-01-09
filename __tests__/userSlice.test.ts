import { describe, expect, test } from '@jest/globals';
import { TUser } from '../src/utils/types';
import {
  userSlice,
  TUserState,
  loginUser
} from '../src/services/slices/userSlice';

const { actions, reducer } = userSlice;

// Тестовый пользователь
const testUser: TUser = {
  email: 'test@example.com',
  name: 'Test User'
};

const testApiResponse = {
  user: testUser,
  accessToken: 'test-token',
  refreshToken: 'test-refresh'
};

describe('Тесты для userSlice', () => {
  test('Тестируем начальное состояние', () => {
    const initialState: TUserState = reducer(undefined, {
      type: 'UNKNOWN_ACTION'
    });
    expect(initialState).toEqual({
      user: null,
      isAuthChecked: false,
      loading: false,
      error: null
    });
  });

  describe('Тесты для синхронных редьюсеров', () => {
    test('Тест для setAuthChecked', () => {
      const initialState = userSlice.getInitialState();

      const action = actions.setAuthChecked(true);
      const newState: TUserState = reducer(initialState, action);

      expect(newState.isAuthChecked).toBe(true);

      expect(newState.loading).toBe(initialState.loading);
      expect(newState.user).toBe(initialState.user);
      expect(newState.error).toBe(initialState.error);
    });

    test('Тест для clearError', () => {
      const state: TUserState = {
        user: testUser,
        isAuthChecked: true,
        loading: false,
        error: 'Тестовая ошибка'
      };

      const action = actions.clearError();
      const newState = reducer(state, action);

      expect(newState.error).toBe(null);
      expect(newState.isAuthChecked).toBe(true);
      expect(newState.loading).toBe(false);
      expect(newState.user).toEqual(testUser);
    });
  });

  describe('Тесты для асинхронных редьюсеров', () => {
    test('Тест для pending (loginUser)', () => {
      const initialState: TUserState = userSlice.getInitialState();

      const pending = { type: loginUser.pending.type };
      const newState = reducer(initialState, pending);

      expect(newState.loading).toBe(true);

      expect(newState.isAuthChecked).toBe(initialState.isAuthChecked);
      expect(newState.user).toBe(initialState.user);
      expect(newState.error).toBe(initialState.error);
    });

    test('Тест для fulfilled (loginUser)', () => {
      const state: TUserState = {
        user: null,
        isAuthChecked: false,
        loading: true,
        error: 'Тестовая ошибка'
      };

      const fulfilled = {
        type: loginUser.fulfilled.type,
        payload: testApiResponse
      };

      const newState = reducer(state, fulfilled);

      expect(newState.error).toBe(null);
      expect(newState.isAuthChecked).toBe(true);
      expect(newState.loading).toBe(false);
      expect(newState.user).toEqual(testUser);
    });

    test('Тест для rejected (loginUser)', () => {
      const initialState: TUserState = userSlice.getInitialState();
      const state = {
        ...initialState,
        loading: true
      };

      const errorMessage = 'Ошибка входа';
      const rejected = {
        type: loginUser.rejected.type,
        error: { message: errorMessage }
      };

      const newState = reducer(state, rejected);

      expect(newState.error).toBe(errorMessage);
      expect(newState.isAuthChecked).toBe(initialState.isAuthChecked);
      expect(newState.loading).toBe(false);
      expect(newState.user).toBe(initialState.user);
    });
  });
});
