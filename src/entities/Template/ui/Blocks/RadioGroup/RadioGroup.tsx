import { useContext } from 'react';

import { FormRadioGroup, FormInput, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { EditingContext } from '../../FieldsGroup/context';

interface RadioGroupProps {
	name: string;
}

export const RadioGroup = ({
	name,
	...restProps
}: RadioGroupProps) => {
	const { isEditing } = useContext(EditingContext);

	return (
		<>
			<FormRadioGroup
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				key={`${name}.${BlockPath.Value}`}
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.RadioButton}
				hidden={!isEditing}
			/>
			<FormInput
				label='Placeholder'
				name={`${name}.${BlockPath.Label}`}
				key={`${name}.${BlockPath.Label}`}
				hidden={!isEditing}
			/>
			<FormInput
				label='Options'
				name={`${name}.${BlockPath.Options}`}
				key={`${name}.${BlockPath.Options}`}
				hidden={!isEditing}
			/>
		</>
	);
};
