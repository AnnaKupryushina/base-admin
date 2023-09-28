import { useState, useContext, useCallback, memo } from 'react';
import cn from 'classnames';

import { useToggle } from 'shared/lib/hooks/useToggle';
import { getKey } from 'shared/lib/helpers/getKey';
import { insertElement } from 'shared/lib/helpers/array/insertElement';
import { Loader } from 'shared/ui/Loader';
import { Block, BlockType } from 'entities/Template/model/types/Template';

import { RenderBlock } from '../RenderBlock';
import { ChooseElementTypeModal } from '../ChooseElementModal/ChooseElementTypeModal';
import { EditingContext } from '../context';
import { AddButton, DeleteButton, EditButton } from '../IconButtons';

import cls from './FieldsGroup.module.scss';

const values: Record<string, Block> = {
	1: {
		id: '',
		type: BlockType.Input,
		label: '',
		value: '',
	},
};

interface FieldsGroupProps {
    order: string[];
    setOrder: React.Dispatch<React.SetStateAction<string[]>>;
}

export const FieldsGroup = memo(({ order, setOrder }: FieldsGroupProps) => {
	const isEditing = useContext(EditingContext);

	const [newBlockKey, setNewBlockKey] = useState<string>('');
	const [index, setIndex] = useState<number>(order.length);

	const [isOpen, toggleIsOpen] = useToggle(false);

	const onAddButtonClick = useCallback((index: number) => {
		const keyOfBlock = getKey();

		setNewBlockKey(keyOfBlock);
		setIndex(index);
		toggleIsOpen();
	}, [toggleIsOpen]);

	const addBlock = useCallback(() => {
		setOrder(order => insertElement(order, index, newBlockKey));
	}, [index, newBlockKey, setOrder]);

	return (
		<div className={cls.form}>
			{/* <ScrollToError /> */}
			<div className={cls.buttonContainer}>
				<AddButton
					isOuter={!!order.length}
					onAdd={() => onAddButtonClick(-1)}
				/>
			</div>
			{!Object.keys(values).length && order.length
				? <Loader />
				: order.map((keyOfBlock, index) => {
					return (
						<div
							className={cn({ [cls.block]: isEditing })}
							key={keyOfBlock}
						>
							<RenderBlock
								hash={keyOfBlock}
								item={values[keyOfBlock]}
							/>
							<EditButton
								onEdit={() => {}}
							/>
							<DeleteButton
								onClick={() => {}}
							/>
							<AddButton
								isOuter={true}
								onAdd={() => onAddButtonClick(index)}
							/>
						</div>
					);
				}
				)} 
			<ChooseElementTypeModal
				keyOfBlock={newBlockKey}
				isOpen={isOpen}
				setToggle={toggleIsOpen}
				onAdd={addBlock}
			/>
		</div>
	);
});
