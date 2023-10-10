import cn from 'classnames';

import { Button, ButtonProps, ButtonShape, ButtonSize } from 'shared/ui/Button/Button';
import Add from 'shared/assets/icons/add.svg';

import cls from './IconButton.module.scss';

interface AddButtonIconProps extends ButtonProps {
    onClick: () => void;
	className: string;
}

export const AddButtonIcon = ({
	onClick,
	className,
	...restProps
}: AddButtonIconProps) => {
	return (
		<Button
			{...restProps}
			className={cn(cls.add, className)}
			onClick={onClick}
			aria-label='add'
			size={ButtonSize.S}
			shape={ButtonShape.Circle}
		>
			<Add />
		</Button>
	);
};
