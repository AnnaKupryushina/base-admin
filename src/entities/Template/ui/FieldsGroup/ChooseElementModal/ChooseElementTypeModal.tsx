import { useState, useCallback, Dispatch, SetStateAction } from 'react';

import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Select } from 'shared/ui/Select/Select';
import { insertElement } from 'shared/lib/helpers/array/insertElement';

import { blockTypesOptions } from '../constants';

import cls from './ChooseElementTypeModal.module.scss';

export interface SelectItem {
	value: string;
	displayName: string;
}

interface ChooseElementTypeProps {
    isOpen: boolean;
    keyOfBlock: string;
    setToggle: () => void;
	index: number;
	setOrder: Dispatch<SetStateAction<[string, string][]>>;
}

export const ChooseElementTypeModal = ({
	isOpen,
	keyOfBlock,
	setToggle,
	setOrder,
	index,
}: ChooseElementTypeProps) => {
	const [blockType, setBlockType] = useState('');

	const onCancel = useCallback(() => {
		setBlockType('');
		setToggle();
	}, [setToggle]);

	const addBlock = useCallback(() => {
		setOrder(order => insertElement(order, index, [keyOfBlock, blockType]));

		onCancel();
	}, [blockType, index, keyOfBlock, onCancel, setOrder]);

	return (
		<Modal isOpen={isOpen} className={cls.container}>
			<Select
				className={cls.select}
				label='Выберите блок'
				options={blockTypesOptions}
				onChange={setBlockType}
				value={blockType}
			/>
			<div className={cls.buttons}>
				<Button
					onClick={onCancel}
					variant={ButtonVariant.Outlined}
				>
                    Cancel
				</Button>
				<Button
					disabled={!blockType}
					onClick={addBlock}
					variant={ButtonVariant.Contained}
				>
                    Add
				</Button>
			</div>
		</Modal>
	);
};
