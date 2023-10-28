import { useContext } from 'react';

import { FormSelect, FormMultiSelect, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { EditingContext } from '../../FieldsGroup/context';
import { Labels } from '../../../model/types/Labels';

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
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.Select}
				hidden={!isEditing}
			/>
			<FormMultiSelect
				label={Labels.Label}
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
