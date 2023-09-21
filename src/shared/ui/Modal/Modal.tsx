import { 
	useState, 
	useRef, 
	PropsWithChildren, 
	MouseEvent, 
	useEffect, 
	useCallback,
} from 'react';
import cn from 'classnames';

import { Portal } from '../Portal/Portal';

import cls from './Modal.module.scss';

const ANIMATION_DELAY = 300;

interface ModalProps {
    className?: string;
	isOpen: boolean;
	onClose: () => void;
	lazy?: boolean;
}

export const Modal = ({ 
	className, 
	isOpen,
	onClose,
	lazy = true,
	children,
}: PropsWithChildren<ModalProps>) => {

	const [isClosing, setIsClosing] = useState(false);
	const [isMounted, setIsMounted] = useState(false);
	const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

	const onContentClick = (event: MouseEvent) => {
		event.stopPropagation();
	};

	const onCloseHandler = useCallback(() => {
		if (onClose) {
			setIsClosing(true);
			timerRef.current = setTimeout(() => onClose(), ANIMATION_DELAY);
			setIsClosing(false);
		}		
	}, [onClose]);

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				onCloseHandler();
			}

		};

		if (isOpen) {
			window.addEventListener('keydown', onKeyDown);
		}

		return () => {
			clearTimeout(timerRef.current);
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [isOpen, onCloseHandler]);

	useEffect(() => {
		if (isOpen) {
			setIsMounted(true);
		}
	}, [isOpen]);

	if (lazy && !isMounted) {
		return  null;
	}

	return (
		<Portal>
			<div className={cn(cls.modal, className, { [cls.opened]: isOpen, [cls.isClosing]: isClosing })}>
				<div 
					className={cls.overlay} 	
					onClick={onCloseHandler}
				>
					<div className={cls.content} onClick={onContentClick}>
						{children}
					</div>
				</div>
			</div>
		</Portal>
	);
};
