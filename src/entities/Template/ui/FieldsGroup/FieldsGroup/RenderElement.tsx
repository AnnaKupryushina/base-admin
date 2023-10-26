import { Dispatch, SetStateAction, useState } from 'react';
import cn from 'classnames';
import { useForm } from 'react-hook-form';

import { EditButtonIcon } from 'shared/ui/Button/IconButton/EditIconButton';
import { DeleteButtonIcon } from 'shared/ui/Button/IconButton/DeleteIconButton';
import { AddButtonIcon } from 'shared/ui/Button/IconButton/AddIconButton';

import { EditingContext } from '../context';
import { RenderBlock } from '../RenderBlock/RenderBlock';
import { BlockType } from '../../../model/types/Template';

import cls from './FieldsGroup.module.scss';

interface RenderBlockProps {
    keyOfBlock: string;
	type: BlockType;
	onAddButtonClick: (index: number) => void;
	index: number;
	setOrder: Dispatch<SetStateAction<[string, BlockType][]>>;
}

export const RenderElement = ({ keyOfBlock, type, onAddButtonClick, index, setOrder }: RenderBlockProps) => {
	const [isEditing, setIsEditing] = useState(true);

	const { unregister } = useForm();

	return (
		<EditingContext.Provider value={{ isEditing, index, setOrder }} key={keyOfBlock}>
			<div className={cn(cls.block, { [cls.isEditing]: isEditing })}>
				<RenderBlock
					hash={keyOfBlock}
					type={type}
				/>
				<EditButtonIcon
					className={cls.edit}
					onClick={() => setIsEditing(item => !item)}
				/>
				<DeleteButtonIcon
					className={cls.delete}
					onClick={() => {
						unregister(keyOfBlock);
						setOrder(order => order.filter(([key]) => key !== keyOfBlock));
					}}
				/>
				<AddButtonIcon
					className={cn(cls.add, 'add_outer')}
					onClick={() => onAddButtonClick(index)}
				/>
			</div>
		</EditingContext.Provider>
	);
};
