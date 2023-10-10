import cn from 'classnames';

import { AddButtonIcon } from 'shared/ui/Button/IconButton/AddIconButton';
import { ButtonProps } from 'shared/ui/Button/Button';

import { EditQenericComponent } from '../../GenericComponent';

import cls from './AddButtonIcon.module.scss';

interface AddButtonIconProps extends ButtonProps {
    isOuter?: boolean;
    onAdd: () => void;
}

export const AddButton = ({
	isOuter = false,
	onAdd,
	...restProps
}: AddButtonIconProps) => {
	return (
		<EditQenericComponent
			layout={null}
			editor={
				<AddButtonIcon
					{...restProps}
					className={cn(cls.add, `add-button-icon_${isOuter ? 'outer' : 'inner' }`)}
					onClick={onAdd}
				/>
			}
		/>
	);
};
