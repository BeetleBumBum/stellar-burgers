import { ProfileOrdersUI } from '@ui-pages';
import { FC, useEffect } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchOrders } from '../../services/slices/profileFeedSlice';
import { getProfileFeedError, getProfileFeeds } from '@selectors';

export const ProfileOrders: FC = () => {
  const dispatch = useDispatch();

  const orders = useSelector(getProfileFeeds);
  const error = useSelector(getProfileFeedError);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (error) {
    return <p className='text'>{error}</p>;
  }

  return <ProfileOrdersUI orders={orders} />;
};
