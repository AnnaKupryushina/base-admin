import { useContext } from 'react';

import { FormSelect, FormInput, FormMultiInput, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { EditingContext } from '../../FieldsGroup/context';

interface SelectProps {
	name: string;
}

export const Select = ({
	name,
	...restProps
}: SelectProps) => {
	const { isEditing } = useContext(EditingContext);

	return (
		<>
			<FormSelect
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				key={`${name}.${BlockPath.Value}`}
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.Select}
				hidden={!isEditing}
			/>
			<FormInput
				label='Placeholder'
				name={`${name}.${BlockPath.Label}`}
				key={`${name}.${BlockPath.Label}`}
				hidden={!isEditing}
			/>
			<FormMultiInput
				label='Options'
				name={`${name}.${BlockPath.Options}`}
				key={`${name}.${BlockPath.Options}`}
				hidden={!isEditing}
			/>
		</>
	);
};
