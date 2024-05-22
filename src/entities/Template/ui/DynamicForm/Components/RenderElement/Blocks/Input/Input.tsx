import { useContext } from 'react';

import { InputProps as InputPropsShared } from 'shared/ui/Input/ControlledInput';
import { FormInput, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../../context';
import { BlockType } from '../../../../../../model/types/Template';
import { Labels } from '../../../../../../model/types/Labels';
import { Status, TemplateView } from '../../../../../../model/types/Status';
import { Validation } from '../../Validation/Validation';

type InputType = BlockType.Input | BlockType.Date | BlockType.DateTime | BlockType.Number | BlockType.File;

const getBlockType: Record<InputType, string> = {
	[BlockType.Input]: 'text',
	[BlockType.Date]: 'date',
	[BlockType.DateTime]: 'datetime-local',
	[BlockType.Number]: 'number',
	[BlockType.File]: 'file',
};

const getPlaceholderText: Record<InputType, string> = {
	[BlockType.Input]: 'Введите текст',
	[BlockType.Date]: '',
	[BlockType.DateTime]: '',
	[BlockType.Number]: 'Введите число',
	[BlockType.File]: '',
};

interface InputProps extends Omit<InputPropsShared, 'type'> {
	name: string;
	type?: InputType;
}

export const Input = ({
	name,
	type = BlockType.Input,
	...restProps
}: InputProps) => {
	const { status, type: templateType } = useContext(EditingContext);

	const handleNumberInput = (event: React.ChangeEvent<HTMLInputElement>) => {
		event.target.value = event.target.value.replace(/[^0-9]/g, '');
	};

	return (
		<>
			<FormInput
				{ ...restProps }
				name={`${BlockPath.Values}.${name}`}
				formPath={name}
				type={getBlockType[type]}
				hidden={status === Status.Editing}
				readOnly={status === Status.Preview}
				isRegister={templateType === TemplateView.Implementation}
				placeholder={getPlaceholderText[type]}
				onInput={type === BlockType.Number ? handleNumberInput : undefined}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={type}
				hidden={status !== Status.Editing}
				isRegister={templateType === TemplateView.Template}
			/>
			<FormInput
				label={Labels.Label}
				name={`${name}.${BlockPath.Label}`}
				hidden={status !== Status.Editing}
				isRegister={templateType === TemplateView.Template}
			/>
			<Validation
				name={name}
				validation={{ required: true }}
			/>
		</>
	);
};
