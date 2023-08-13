import { 
	useState, 
	useRef, 
	PropsWithChildren, 
	MouseEvent, 
	useEffect, 
	useCallback,
} from 'react';
import cn from 'classnames';

import { useTheme } from 'App/providers/ThemeProvider';

import { Portal } from '../Portal/Portal';

import cls from './Modal.module.scss';

const ANIMATION_DELAY = 300;

interface ModalProps {
    className?: string;
	isOpen: boolean;
	onClose: () => void;
}

export const Modal = ({ 
	className, 
	isOpen,
	onClose,
	children,
}: PropsWithChildren<ModalProps>) => {

	const [isClosing, setIsClosing] = useState(false);
	const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

	const { theme } = useTheme();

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

	return (
		<Portal>
			<div className={cn(cls.modal, className, theme, { [cls.opened]: isOpen, [cls.isClosing]: isClosing })}>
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
