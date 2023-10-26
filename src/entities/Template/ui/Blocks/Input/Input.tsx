import { useContext } from 'react';

import { InputProps as InputPropsShared } from 'shared/ui/Input/Input';
import { FormInput, BlockPath} from 'shared/ui/Form';

import { BlockType } from '../../../model/types/Template';
import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../FieldsGroup/context';

const getBlockType: Record<string, BlockType> = {
	text: BlockType.Input,
	date: BlockType.Date,
	'datetime-local': BlockType.DateTime,
	number: BlockType.Number,
	file: BlockType.File,
};

interface InputProps extends InputPropsShared {
	name: string;
	type?: string;
}

export const Input = ({
	name,
	type = 'text',
	...restProps
}: InputProps) => {
	const { isEditing } = useContext(EditingContext);

	return (
		<>
			<FormInput
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				key={`${name}.${BlockPath.Value}`}
				type={type}
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={getBlockType[type]}
				hidden={!isEditing}
			/>
			<FormInput
				label='Placeholder'
				name={`${name}.${BlockPath.Label}`}
				key={`${name}.${BlockPath.Label}`}
				hidden={!isEditing}
			/>
		</>
	);
};
