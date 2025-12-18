import { ProfileOrdersUI } from '@ui-pages';
import { FC, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../../services/slices/profileFeedSlice';
import { AppDispatch, RootState } from '../../services/store';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  const orders = useSelector((state: RootState) => state.profileFeed.orders);
  const error = useSelector((state: RootState) => state.profileFeed.error);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (error) {
    return <p className='text'>{error}</p>;
  }

  return <ProfileOrdersUI orders={orders} />;
};
