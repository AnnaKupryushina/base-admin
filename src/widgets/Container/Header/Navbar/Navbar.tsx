import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import cn from 'classnames';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { getUserAuthData } from 'entities/User/model/selectors/getUserAuthData';
import { userActions } from 'entities/User';
import { LoginModal } from 'features/AuthByUsername';

import cls from './Navbar.module.scss';

interface NavBarProps {
    className: string;
}

export const Navbar = ({ className }: NavBarProps) => {
	const [isAuthModal, setIsAuthModal] = useState(false);

	const authData = useSelector(getUserAuthData);
	const dispatch = useDispatch();

	const onShowModal = () => {
		setIsAuthModal(true);
	};

	const onLogOut = () => {
		dispatch(userActions.logout());
	};

	return (
		<div className={cn(cls.navbar, className)}>
			{authData
				?  <Button
					className={cls.links}
					variant={ButtonVariant.Outlined}
					onClick={onLogOut}
				>
					Logout
				</Button>
				: <>
					<Button
						className={cls.links}
						variant={ButtonVariant.Outlined}
						onClick={onShowModal}
					>
						Войти
					</Button>
					<LoginModal
						isOpen={isAuthModal}
						setIsAuthModal={setIsAuthModal}
					/>
				</>
			}
		</div>
	);
};
