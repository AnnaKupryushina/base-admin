import { useSelector } from 'react-redux';

import { Button, ButtonVariant } from 'shared/ui/Button';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { getAuthorized } from 'features/Authorization/model/slice/selectors';
import { login, logout } from 'features/Authorization/model/services/authService';

export const AuthButton = () => {
	const dispatch = useAppDispatch();

	const isAuthorized = useSelector(getAuthorized);

	const onLogin = () => {
		dispatch(login());
	};

	const onLogOut = () => {
		dispatch(logout());
	};

	return (
		isAuthorized
			?  <Button
				variant={ButtonVariant.Outlined}
				onClick={onLogOut}
			>
				Выйти
			</Button>
			:  <Button
				variant={ButtonVariant.Outlined}
				onClick={onLogin}
			>
				Войти
			</Button>
	);
};
