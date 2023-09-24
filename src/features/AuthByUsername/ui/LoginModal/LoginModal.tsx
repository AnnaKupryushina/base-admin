import cn from 'classnames';

import { Modal } from 'shared/ui/Modal/Modal';

import { LoginForm } from '../LoginForm/LoginForm';

import cls from './LoginModal.module.scss';

interface LoginModalProps {
    className?: string;
	isOpen: boolean;
	onClose: () => void;
}

export const LoginModal = ({ 
	className, 
	isOpen, 
	onClose,
}: LoginModalProps) => {
	return (
		<Modal 
			className={cn(cls.LoginForm, className)} 
			isOpen={isOpen} 
			onClose={onClose}
		>
			<LoginForm 
				//onSuccess={onClose} 
			/>
		</Modal>
	);
};
