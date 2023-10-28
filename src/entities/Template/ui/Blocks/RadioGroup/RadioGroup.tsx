import { useContext } from 'react';

import { FormRadioGroup, BlockPath, FormMultiSelect } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { EditingContext } from '../../FieldsGroup/context';
import { Labels } from '../../../model/types/Labels';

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
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.RadioButton}
				hidden={!isEditing}
			/>
			<FormMultiSelect
				label={Labels.Options}
				name={`${name}.${BlockPath.Label}`}
				initialOptions={[]}
				hidden={!isEditing}
			/>
			<FormMultiSelect
				label={Labels.Options}
				name={`${name}.${BlockPath.Options}`}
				initialOptions={[]}
				isMulti={true}
				hidden={!isEditing}
			/>
		</>
	);
};
