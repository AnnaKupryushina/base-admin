import { useState, useCallback } from 'react';

import { Button, ButtonTheme } from 'shared/ui/Button/Button';
import { Modal } from 'shared/ui/Modal/Modal';
import { Block, BlockType } from 'entities/Template/model/types/Template';
import { Select } from 'shared/ui/Select/Select';
import { blockTypes } from '../constants';

import cls from './ChooseElementTypeModal.module.scss';

export interface SelectItem {
	value: string | number;
	displayName: string;
}

interface ChooseElementTypeProps {
    isOpen: boolean;
    keyOfBlock: string;
    setToggle: () => void;
    onAdd: () => void;
}

export const ChooseElementTypeModal = ({
	isOpen,
	keyOfBlock,
	setToggle,
	onAdd,
}: ChooseElementTypeProps) => {

	const [blockType, setBlockType] = useState('');

	const onCancel = useCallback(() => {
		setBlockType('');
		setToggle();
	}, [setToggle]);

	const addBlock = useCallback(() => {
		let obj: Block | null = null;

		switch (blockType) {
		case BlockType.Input:
			obj = { type: BlockType.Input, label: '', value: '' };
			break;
		default:
			throw new Error('The block has an unexpected type');
		}

		//setFieldValue(keyOfBlock, obj);
		onAdd();

		onCancel();
	}, [blockType, onAdd, onCancel]);

	return (
		<Modal isOpen={isOpen}>
			<Select
				className={cls.select}
				label='Выберите блок'
				options={[{ value: '', displayName: '' }, ...blockTypes]}
				onChange={setBlockType}
				value={blockType}
			/>
			<div className={cls.buttons}>
				<Button
					onClick={onCancel}
					theme={ButtonTheme.Outlined}
				>
                    Cancel
				</Button>
				<Button
					disabled={!blockType}
					onClick={addBlock}
					theme={ButtonTheme.Contained}
				>
                    Add
				</Button>
			</div>
		</Modal>
	);
};
