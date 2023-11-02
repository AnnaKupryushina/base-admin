import { Dispatch, SetStateAction, useState } from 'react';
import cn from 'classnames';
import { useForm } from 'react-hook-form';

import { EditButtonIcon } from 'shared/ui/Button/IconButton/EditIconButton';
import { DeleteButtonIcon } from 'shared/ui/Button/IconButton/DeleteIconButton';
import { AddButtonIcon } from 'shared/ui/Button/IconButton/AddIconButton';

import { EditingContext } from '../context';
import { Input } from './Blocks/Input/Input';
import { Select } from './Blocks/Select/Select';
import { TextBlock } from './Blocks/TextBlock/TextBlock';
import { Label } from './Blocks/Label/Label';
import { CheckBox } from './Blocks/CheckBox/CheckBox';
import { RadioGroup } from './Blocks/RadioGroup/RadioGroup';
import { BlockType } from '../../../model/types/Template';
import { Status } from '../../../model/types/Status';

import cls from '../FieldsGroup.module.scss';

const RenderBlock = ({ type, keyOfBlock }: { type: BlockType, keyOfBlock: string }) => {
	const blocks = {
		[BlockType.Input]: <Input name={keyOfBlock} />,
		[BlockType.Select]: <Select name={keyOfBlock} />,
		[BlockType.TextEditor]: <TextBlock name={keyOfBlock} />,
		[BlockType.Date]: <Input name={keyOfBlock} type={BlockType.Date} />,
		[BlockType.DateTime]: <Input name={keyOfBlock} type={BlockType.DateTime} />,
		[BlockType.Number]: <Input name={keyOfBlock} type={BlockType.Number} />,
		[BlockType.Label]: <Label name={keyOfBlock} />,
		[BlockType.CheckBox]: <CheckBox name={keyOfBlock} />,
		[BlockType.RadioButton]: <RadioGroup name={keyOfBlock} />,
		[BlockType.File]: <Input name={keyOfBlock} type={BlockType.File} />,

	};

	return blocks[type];
};

interface RenderBlockProps {
    keyOfBlock: string;
	type: BlockType;
	onAddButtonClick: (index: number) => void;
	index: number;
	setOrder: Dispatch<SetStateAction<[string, BlockType][]>>;
}

export const RenderElement = ({ keyOfBlock, type, onAddButtonClick, index, setOrder }: RenderBlockProps) => {
	const [status, setStatus] = useState(Status.Editing);

	const { unregister } = useForm();

	return (
		<EditingContext.Provider value={{ status, index, setOrder }} key={keyOfBlock}>
			<div className={cn(cls.block, { [cls.isEditing]: status === Status.Editing })}>
				<AddButtonIcon
					className={cn(cls.addBefore, 'add_outer')} //TODO check add button classes
					onClick={() => onAddButtonClick(index - 1)}
					hidden={status !== Status.Editing}
				/>
				<RenderBlock
					keyOfBlock={keyOfBlock}
					type={type}
				/>
				<EditButtonIcon
					className={cls.edit}
					onClick={() => setStatus(status => status === Status.Editing ? Status.Preview : Status.Editing)}
					hidden={status === Status.User}
				/>
				<DeleteButtonIcon
					className={cls.delete}
					onClick={() => {
						unregister(keyOfBlock);
						setOrder(order => order.filter(([key]) => key !== keyOfBlock));
					}}
					hidden={status !== Status.Editing}
				/>
				<AddButtonIcon
					className={cn(cls.add, 'add_outer')}
					onClick={() => onAddButtonClick(index)}
					hidden={status !== Status.Editing}
				/>
			</div>
		</EditingContext.Provider>
	);
};
