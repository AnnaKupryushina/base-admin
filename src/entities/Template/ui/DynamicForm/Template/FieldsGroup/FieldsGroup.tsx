import { useState, useCallback, useEffect } from 'react';
import cn from 'classnames';
import { useFormContext } from 'react-hook-form';

import { useToggle } from 'shared/lib/hooks/useToggle';
import { getKey } from 'shared/lib/helpers/getKey';
import { AddButtonIcon } from 'shared/ui/Button/IconButton/AddIconButton';
import { BlockPath } from 'shared/ui/Form';
import { Error } from 'shared/ui/Error/Error';

import { ChooseElementTypeModal } from './ChooseElementModal/ChooseElementTypeModal';
import { RenderElement } from '../../Components/RenderElement/RenderElement';
import { Status, TemplateView } from '../../../../model/types/Status';

import cls from './FieldsGroup.module.scss';

export const FieldsGroup = ({ className }: { className: string }) => {
	const { register, setValue, formState: { errors } } = useFormContext();

	const [order, setOrder] = useState<string[]>([]);
	const [newBlockKey, setNewBlockKey] = useState('');
	const [index, setIndex] = useState<number>(order.length);

	const hasItems = order.length;

	const [isOpen, toggleIsOpen] = useToggle(false);

	const onAddButtonClick = useCallback((index: number) => {
		const keyOfBlock = getKey();

		setNewBlockKey(keyOfBlock);
		setIndex(index);
		toggleIsOpen();
	}, [toggleIsOpen]);

	useEffect(() => {
		register(BlockPath.Order);
		setValue(BlockPath.Order, [...order]);
	}, [order, register, setValue]);

	return (
		<>
			<div className={cn(cls.form, className)}>
				{/* <ScrollToError /> */}
				{!hasItems &&
					<div className={cls.buttonContainer}>
						<AddButtonIcon
							className={cn(cls.add, `add_${hasItems ? 'outer' : 'inner'}`)}
							onClick={() => onAddButtonClick(-1)}
						/>
					</div>
				}
				{order.map((keyOfBlock, index) => (
					<RenderElement
						key={keyOfBlock}
						keyOfBlock={keyOfBlock}
						onAddButtonClick={onAddButtonClick}
						index={index}
						setOrder={setOrder}
						initialStatus={Status.Editing}
						type={TemplateView.Template}
					/>
				))}
				<ChooseElementTypeModal
					index={index}
					keyOfBlock={newBlockKey}
					setOrder={setOrder}
					isOpen={isOpen}
					setToggle={toggleIsOpen}
					key={isOpen.toString()}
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
