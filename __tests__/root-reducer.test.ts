import { ingredientsSlice } from '../src/services/slices/ingredientsSlice';
import { rootReducer } from '../src/services/root-reducer';
import { describe, expect, test } from '@jest/globals';
import { constructorSlice } from '../src/services/slices/constructorSlice';
import { orderSlice } from '../src/services/slices/orderSlice';
import { userSlice } from '../src/services/slices/userSlice';
import { feedSlice } from '../src/services/slices/feedSlice';
import { profileFeedSlice } from '../src/services/slices/profileFeedSlice';

describe('тест для rootReducer', () => {
  test('rootReducer возвращает изначальное состояние правильно', () => {
    const initialState = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    expect(initialState).toHaveProperty('ingredients');
    expect(initialState).toHaveProperty('burgerConstructor');
    expect(initialState).toHaveProperty('order');
    expect(initialState).toHaveProperty('user');
    expect(initialState).toHaveProperty('feed');
    expect(initialState).toHaveProperty('profileFeed');
  });

  test('Тестируем правильную инициализацию', () => {
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    expect(state.ingredients).toEqual(ingredientsSlice.getInitialState());
    expect(state.burgerConstructor).toEqual(constructorSlice.getInitialState());
    expect(state.order).toEqual(orderSlice.getInitialState());
    expect(state.user).toEqual(userSlice.getInitialState());
    expect(state.feed).toEqual(feedSlice.getInitialState());
    expect(state.profileFeed).toEqual(profileFeedSlice.getInitialState());
  });
});
