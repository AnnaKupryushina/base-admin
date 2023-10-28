import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { FormSelect, FormMultiInput, BlockPath, FormMultiSelect } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { Labels } from '../../../model/types/Labels';
import { EditingContext } from '../../FieldsGroup/context';

interface LabelProps {
	name: string;
}

export const Label = ({
	name,
	...restProps
}: LabelProps) => {
	const { register, getValues, setValue } = useForm();

	const { isEditing } = useContext(EditingContext);

	useEffect(() => {
		register(`${name}.${BlockPath.Label}`, { [name]: { label: 'Label' } });
		setValue(`${name}.${BlockPath.Label}`, 'Label');
	}, [name, register, getValues, setValue]);

	return (
		<>
			<FormMultiSelect
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				label={Labels.ChooseLabels}
				initialOptions={[]}
				isMulti={true}
				hidden={isEditing}
			/>

			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.Label}
				hidden={!isEditing}
			/>
			<FormMultiSelect
				{ ...restProps }
				name={`${name}.${BlockPath.Options}`}
				label={Labels.ChooseLabels}
				initialOptions={[]}
				isMulti={true}
				hidden={!isEditing}
			/>
		</>
	);
};
