// import { useCallback } from 'react';
// import { useDispatch } from 'react-redux';
// import cn from 'classnames';

// import { Modal } from 'shared/ui/Modal/Modal';

// import { LoginForm } from '../LoginForm/LoginForm';
// import { loginActions } from '../../model/slice/loginSlice';

// import cls from './LoginModal.module.scss';

// interface LoginModalProps {
// 	className?: string;
// 	isOpen: boolean;
// 	setIsAuthModal: (open: boolean) => void;
// }

// export const LoginModal = ({
// 	className,
// 	isOpen,
// 	setIsAuthModal,
// }: LoginModalProps) => {
// 	const dispatch = useDispatch();

// 	const onCloseModal = useCallback(() => {
// 		setIsAuthModal(false);
// 		dispatch(loginActions.resetError());
// 	}, [dispatch, setIsAuthModal]);

// 	return (
// 		<Modal
// 			className={cn(cls.loginModal, className)}
// 			isOpen={isOpen}
// 			onClose={onCloseModal}
// 		>
// 			<LoginForm
// 				onSuccess={onCloseModal}
// 			/>
// 		</Modal>
// 	);
// };
export {};
