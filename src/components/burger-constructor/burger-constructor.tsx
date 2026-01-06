import React, { FC } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from '../../services/store';
import { BurgerConstructorUI } from '@ui';
import { clearOrder, createOrder } from '../../services/slices/orderSlice';
import { removeIngredient } from '../../services/slices/constructorSlice';
import { TIngredient } from '../../utils/types';
import {
  getConstructorBun,
  getConstructorIngredients,
  getCurrentOrder,
  getOrderLoading,
  getUser
} from '@selectors';

export const BurgerConstructor: FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector(getUser);
  const orderRequest = useSelector(getOrderLoading);
  const orderModalData = useSelector(getCurrentOrder);

  const bun = useSelector(getConstructorBun);
  const ingredients = useSelector(getConstructorIngredients);

  const onOrderClick = () => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    if (!bun) {
      console.error('Булка не выбрана!');
      return;
    }

    if (orderRequest) {
      return;
    }

    const ingredientIds: string[] = [];

    ingredientIds.push(bun._id);
    ingredientIds.push(bun._id);

    ingredients.forEach((ingredient: TIngredient) => {
      ingredientIds.push(ingredient._id);
    });

    dispatch(createOrder(ingredientIds));
  };

  const handleDeleteIngredient = (index: number) => {
    dispatch(removeIngredient(index));
  };

  const closeOrderModal = () => {
    dispatch(clearOrder());
  };

  const price = React.useMemo(() => {
    const bunPrice = bun ? bun.price * 2 : 0;
    const ingredientsPrice = ingredients.reduce(
      (total: number, ingredient: TIngredient) => total + ingredient.price,
      0
    );
    return bunPrice + ingredientsPrice;
  }, [bun, ingredients]);

  return (
    <BurgerConstructorUI
      price={price}
      orderRequest={orderRequest}
      constructorItems={{ bun, ingredients }}
      orderModalData={orderModalData}
      onOrderClick={onOrderClick}
      onDeleteIngredient={handleDeleteIngredient}
      closeOrderModal={closeOrderModal}
    />
  );
};
