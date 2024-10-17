import { useSelector } from 'react-redux';
import cn from 'classnames';

import { getAuthorized } from 'App/providers/auth/model/slice/selectors';
import { login, logout } from 'App/providers/auth/model/services/authService';
import { Button, ButtonVariant } from 'shared/ui/Button';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import cls from './Navbar.module.scss';

interface NavBarProps {
	className: string;
}

export const Navbar = ({ className }: NavBarProps) => {
	const isAuthorized = useSelector(getAuthorized);

	const dispatch = useAppDispatch();

	const onLogin = async () => {
		dispatch(login());
	};

	const onLogOut = async () => {
		dispatch(logout());
	};

	return (
		<div className={cn(cls.navbar, className)}>
			{isAuthorized
				?  <Button
					className={cls.links}
					variant={ButtonVariant.Outlined}
					onClick={onLogOut}
				>
					Выйти
				</Button>
				:  <Button
					className={cls.links}
					variant={ButtonVariant.Outlined}
					onClick={onLogin}
				>
					Войти
				</Button>
				
			}
		</div>
	);
};
