import { useContext } from 'react';

import { FormCheckBox, FormInput, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { EditingContext } from '../../FieldsGroup/context';
import { Labels } from '../../../model/types/Labels';

interface CheckBoxProps {
	name: string;
}

export const CheckBox = ({
	name,
	...restProps
}: CheckBoxProps) => {
	const { isEditing } = useContext(EditingContext);

	return (
		<>
			<FormCheckBox
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.CheckBox}
				hidden={!isEditing}
			/>
			<FormInput
				label={Labels.Label}
				name={`${name}.${BlockPath.Label}`}
				hidden={!isEditing}
			/>
		</>
	);
};
