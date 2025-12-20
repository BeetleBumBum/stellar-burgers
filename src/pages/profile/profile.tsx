import { ProfileUI } from '@ui-pages';
import { FC, SyntheticEvent, useEffect, useState } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { updateUser } from '../../services/slices/userSlice';
import { getUser } from '@selectors';

export const Profile: FC = () => {
  const dispatch = useDispatch();
  const user = useSelector(getUser);

  const [initialForm, setInitialForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: ''
  });

  const [formValue, setFormValue] = useState(initialForm);

  useEffect(() => {
    if (user) {
      const newInitial = {
        name: user.name || '',
        email: user.email || '',
        password: ''
      };
      setInitialForm(newInitial);
      setFormValue(newInitial);
    }
  }, [user]);

  const isFormChanged =
    formValue.name !== user?.name ||
    formValue.email !== user?.email ||
    !!formValue.password;

  const handleSubmit = async (e: SyntheticEvent) => {
    e.preventDefault();
    if (!isFormChanged) return;

    try {
      const updateData: { name?: string; email?: string; password?: string } =
        {};

      if (formValue.name !== initialForm.name) {
        updateData.name = formValue.name;
      }

      if (formValue.email !== initialForm.email) {
        updateData.email = formValue.email;
      }

      if (formValue.password !== '') {
        updateData.password = formValue.password;
      }

      const result = await dispatch(updateUser(updateData)).unwrap();

      if (result.user) {
        setInitialForm({
          name: result.user.name || formValue.name,
          email: result.user.email || formValue.email,
          password: ''
        });

        setFormValue((prev) => ({
          ...prev,
          password: ''
        }));
      }
    } catch (error) {
      console.error('Ошибка: ', error);
    }
  };

  const handleCancel = (e: SyntheticEvent) => {
    e.preventDefault();
    setFormValue(initialForm);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValue((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <ProfileUI
      formValue={formValue}
      isFormChanged={isFormChanged}
      handleCancel={handleCancel}
      handleSubmit={handleSubmit}
      handleInputChange={handleInputChange}
    />
  );
};
