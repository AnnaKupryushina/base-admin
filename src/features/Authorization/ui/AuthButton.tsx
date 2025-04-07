import { Button, ButtonVariant } from 'shared/ui/Button';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { getAuthorized } from 'features/Authorization/model/slice/selectors';
import { logout } from 'features/Authorization/model/services/authService';
import { useSelector } from 'react-redux';

export const AuthButton = () => {
	const dispatch = useAppDispatch();

	const isAuthorized = useSelector(getAuthorized);


  const onLogOut = () => {
    dispatch(logout());
  };

  return (
    isAuthorized
      ? <Button
          variant={ButtonVariant.Outlined}
          onClick={onLogOut}
        >
          Выйти
        </Button>
      : null
  );
};
