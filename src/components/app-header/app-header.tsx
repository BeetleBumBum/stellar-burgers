import { FC } from 'react';
import { AppHeaderUI } from '@ui';
import { useSelector } from 'react-redux';
import { RootState } from 'src/services/store';
import { TUser } from '@utils-types';

export const AppHeader: FC = () => {
  const { user } = useSelector((state: RootState) => state.user);
  const userName = user ? (user as TUser).name : '';
  return <AppHeaderUI userName={userName} />;
};
