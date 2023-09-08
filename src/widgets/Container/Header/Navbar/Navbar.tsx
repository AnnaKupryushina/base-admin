import { useState } from 'react';
import cn from 'classnames';

import cls from './Navbar.module.scss';
import { Button, ButtonTheme } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';

interface NavBarProps {
    className: string;
}

export const Navbar = ({ className }: NavBarProps) => {
	const [isAuthModal, setIsAuthModal] = useState(false);

	const onToggleModal = () => {
		setIsAuthModal(prev => !prev);
	};

	return (
		<div className={cn(cls.navbar, className)}>
			<Button 
				className={cls.links} 
				theme={ButtonTheme.ClearInverted} 
				onClick={onToggleModal}
			>
				Login
			</Button>
			<Modal 
				isOpen={isAuthModal} 
				onClose={onToggleModal}
			>
			</Modal>
		</div>
	);
};
