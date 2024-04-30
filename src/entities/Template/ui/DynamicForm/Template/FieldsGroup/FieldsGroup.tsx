import { useState, useCallback, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { useToggle } from 'shared/lib/hooks/useToggle';
import { getKey } from 'shared/lib/helpers/getKey';
import { AddButtonIcon } from 'shared/ui/Button';
import { BlockPath } from 'shared/ui/Form';
import { Error } from 'shared/ui/Error/Error';
import { useDragDrop } from 'shared/lib/hooks/useDragDrop';
import { Draggable } from 'shared/ui/Draggable/Draggable';

import { ChooseElementTypeModal } from './ChooseElementModal/ChooseElementTypeModal';
import { RenderElement } from '../../Components/RenderElement/RenderElement';
import { Status, TemplateView } from '../../../../model/types/Status';
import { Template } from '../../../../model/types/Template';

import cls from './FieldsGroup.module.scss';

export const FieldsGroup = ({ className, initialValues, onAddElement }: { className: string, initialValues: Template, onAddElement: () => void }) => {
	const { register, setValue, formState: { errors } } = useFormContext();

	const [order, setOrder] = useState<string[]>(initialValues.order);
	const [newBlockKey, setNewBlockKey] = useState('');
	const [index, setIndex] = useState<number>(order.length);

	useEffect(() => {
		if (order.length > initialValues.order.length) {
			onAddElement();
		}
	}, [order, initialValues.order, onAddElement]);

	const hasItems = order.length;

	const [isOpen, toggleIsOpen] = useToggle(false);

	const onAddButtonClick = useCallback((index: number) => {
		const keyOfBlock = getKey();

		setNewBlockKey(keyOfBlock);
		setIndex(index);
		toggleIsOpen();
	}, [toggleIsOpen]);

	const draggable = useDragDrop(order);

	useEffect(() => {
		register(BlockPath.Order);
		setValue(BlockPath.Order, [...draggable.items]);
	}, [draggable, register, setValue]);

	return (
		<>
			<div className={className}>
				{/* <ScrollToError /> */}
				{!hasItems &&
					<div className={cls.buttonContainer}>
						<AddButtonIcon
							className={cls.add}
							onClick={() => onAddButtonClick(-1)}
						/>
					</div>
				}
				{draggable.items.map((keyOfBlock, index) => (
					<Draggable tag='div' key={keyOfBlock} index={index} {...draggable}>
						<RenderElement
							keyOfBlock={keyOfBlock}
							onAddButtonClick={onAddButtonClick}
							index={index}
							setOrder={setOrder}
							initialStatus={Status.Editing}
							type={TemplateView.Template}
						/>
					</Draggable>
				))}
				<ChooseElementTypeModal
					index={index}
					keyOfBlock={newBlockKey}
					setOrder={setOrder}
					isOpen={isOpen}
					setToggle={toggleIsOpen}
					key={String(isOpen)}
				/>
			</div>
			{!hasItems &&
				<Error
					error={errors?.[BlockPath.Order]?.message as string}
					className={cls.error}
				/>
			}
		</>
	);
};
