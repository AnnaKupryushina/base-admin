import { useContext } from 'react';

import { InputProps as InputPropsShared } from 'shared/ui/Input/UncontrolledInput';
import { FormInput, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../../context';
import { BlockType } from '../../../../../model/types/Template';
import { Labels } from '../../../../../model/types/Labels';
import { Status } from '../../../../../model/types/Status';
import { Validation } from '../../Validation/Validation';

type InputType = BlockType.Input | BlockType.Date | BlockType.DateTime | BlockType.Number | BlockType.File;

const getBlockType: Record<InputType, string> = {
	[BlockType.Input]: 'text',
	[BlockType.Date]: 'date',
	[BlockType.DateTime]: 'datetime-local',
	[BlockType.Number]: 'number',
	[BlockType.File]: 'file',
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
	const { status } = useContext(EditingContext);

	return (
		<>
			<FormInput
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				type={getBlockType[type]}
				hidden={status === Status.Editing}
				readOnly={status === Status.Preview}
				isRegister={status === Status.User}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={type}
				hidden={status !== Status.Editing}
			/>
			<FormInput
				label={Labels.Label}
				name={`${name}.${BlockPath.Label}`}
				hidden={status !== Status.Editing}
			/>
			<Validation
				name={name}
				validation={{ required: true, minLength: 150 }}
			/>
		</>
	);
};
