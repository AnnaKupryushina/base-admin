import cn from 'classnames';

import EditIcon from 'shared/assets/icons/edit.svg';
import { ButtonProps, ButtonSize, Button, ButtonShape } from 'shared/ui/Button/Button';

import cls from './IconButton.module.scss';

export interface EditButtonIconProps extends Omit<ButtonProps, 'name'> {
    onEdit?: () => void;
	className: string;
}

export const EditButtonIcon = ({
	onEdit,
	className,
	...restProps
}: EditButtonIconProps) => {
	return (
		<Button
			{...restProps}
			className={cn(cls.edit, className)}
			onClick={onEdit}
			aria-label='edit'
			size={ButtonSize.S}
			shape={ButtonShape.Circle}
		>
			<EditIcon />
		</Button>
	);
};
