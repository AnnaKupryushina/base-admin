import { useContext } from 'react';

import { InputProps as InputPropsShared } from 'shared/ui/Input/Input';
import { FormInput, BlockPath, FormMultiSelect} from 'shared/ui/Form';


import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../FieldsGroup/context';
import { BlockType } from '../../../model/types/Template';
import { Labels } from '../../../model/types/Labels';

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
				type={type}
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={getBlockType[type]}
				hidden={!isEditing}
			/>
			<FormMultiSelect
				label={Labels.Label}
				name={`${name}.${BlockPath.Label}`}
				initialOptions={[]}
				hidden={!isEditing}
			/>
		</>
	);
};
