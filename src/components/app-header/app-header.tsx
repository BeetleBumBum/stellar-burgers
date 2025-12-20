import { FC } from 'react';
import { AppHeaderUI } from '@ui';
import { useSelector } from '../../services/store';
import { TUser } from '@utils-types';
import { getUser } from '@selectors';

export const AppHeader: FC = () => {
  const user = useSelector(getUser);
  const userName = user ? (user as TUser).name : '';
  return <AppHeaderUI userName={userName} />;
};
