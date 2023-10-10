import { memo } from 'react';

import { ButtonProps as MuiButtonProps } from 'shared/ui/Button/Button';
import { DeleteButtonIcon } from 'shared/ui/Button/IconButton/DeleteIconButton';

import { EditQenericComponent } from '../../GenericComponent';

import cls from './DeleteButtonIcon.module.scss';

export interface DeleteButtonIconProps extends Omit<MuiButtonProps, 'name'> {
	onClick: () => void;
}

export const DeleteButton = memo(({
	onClick,
	...restProps
}: DeleteButtonIconProps) => {
	return (
		<EditQenericComponent
			layout={null}
			editor={
				<DeleteButtonIcon
					{...restProps}
					className={cls.delete}
					onClick={onClick}
				/>
			}
		/>
	);
});
