import { RootState } from './store';
import { createSelector } from '@reduxjs/toolkit';

export const getIngredientsItems = (state: RootState) =>
  state.ingredients.items;

// Ингредиенты
export const getIngredients = (state: RootState) => state.ingredients.items;
export const getIngredientsLoading = (state: RootState) =>
  state.ingredients.loading;
export const getIngredientsError = (state: RootState) =>
  state.ingredients.error;

export const getBuns = createSelector([getIngredientsItems], (items) =>
  items.filter((item) => item.type === 'bun')
);

export const getMains = createSelector([getIngredientsItems], (items) =>
  items.filter((item) => item.type === 'main')
);

export const getSauces = createSelector([getIngredientsItems], (items) =>
  items.filter((item) => item.type === 'sauce')
);

// Конструктор
export const getConstructorState = (state: RootState) =>
  state.burgerConstructor;
export const getConstructorBun = (state: RootState) =>
  state.burgerConstructor.bun;
export const getConstructorIngredients = (state: RootState) =>
  state.burgerConstructor.ingredients;
export const getConstructorItems = (state: RootState) => ({
  bun: state.burgerConstructor.bun,
  ingredients: state.burgerConstructor.ingredients
});

// Заказы
export const getCurrentOrder = (state: RootState) => state.order.currentOrder;
export const getOrderLoading = (state: RootState) => state.order.loading;
export const getOrderError = (state: RootState) => state.order.error;

// Пользователь
export const getUser = (state: RootState) => state.user.user;
export const getAuthChecked = (state: RootState) => state.user.isAuthChecked;
export const getUserLoading = (state: RootState) => state.user.loading;
export const getUserError = (state: RootState) => state.user.error;

// Лента заказов
export const getFeeds = (state: RootState) => state.feed.orders;
export const getTotal = (state: RootState) => state.feed.total;
export const getTotalToday = (state: RootState) => state.feed.totalToday;

// Лента заказов профиля
export const getProfileFeeds = (state: RootState) => state.profileFeed.orders;
export const getProfileFeedError = (state: RootState) =>
  state.profileFeed.error;
