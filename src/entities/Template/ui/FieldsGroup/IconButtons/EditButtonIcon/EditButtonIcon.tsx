import { ButtonProps } from 'shared/ui/Button/Button';
import { EditButtonIcon } from 'shared/ui/Button/IconButton/EditIconButton';

import { EditQenericComponent } from '../../GenericComponent';

import cls from './EditButtonIcon.module.scss';

export interface EditButtonIconProps extends Omit<ButtonProps, 'name'> {
    onEdit?: () => void;
}

export const EditButton = ({
	onEdit,
	...restProps
}: EditButtonIconProps) => {
	return (
		<EditQenericComponent
			layout={null}
			editor={
				<EditButtonIcon
					{...restProps}
					className={cls.edit}
					onClick={onEdit}
				/>
			}
		/>
	);
};
