import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import cn from 'classnames';

import { Button, ButtonTheme } from 'shared/ui/Button/Button';
import { getUserAuthData } from 'entities/User/model/selectors/getUserAuthData';
import { LoginModal } from 'features/AuthByUsername';
import { userActions } from 'entities/User';

import cls from './Navbar.module.scss';

interface NavBarProps {
    className: string;
}

export const Navbar = ({ className }: NavBarProps) => {
	const [isAuthModal, setIsAuthModal] = useState(false);

	const authData = useSelector(getUserAuthData);
	const dispatch = useDispatch();

	const onCloseModal = () => {
		setIsAuthModal(false);
	};

	const onShowModal = () => {
		setIsAuthModal(true);
	};

	const onLogOut = () => {
		dispatch(userActions.logout());
	};

	if (authData) {
		return (
			<div className={cn(cls.navbar, className)}>
				<Button 
					className={cls.links} 
					theme={ButtonTheme.ClearInverted} 
					onClick={onLogOut}
				>
					Logout
				</Button>
				<LoginModal 
					isOpen={isAuthModal} 
					onClose={onCloseModal}
				/>
			</div>
		);
	}

	return (
		<div className={cn(cls.navbar, className)}>
			<Button 
				className={cls.links} 
				theme={ButtonTheme.ClearInverted} 
				onClick={onShowModal}
			>
				Login
			</Button>
			<LoginModal 
				isOpen={isAuthModal} 
				onClose={onCloseModal}
			/>
		</div>
	);
};
