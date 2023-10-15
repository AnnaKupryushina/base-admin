import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { FormSelect, FormMultiInput, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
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

		console.log(getValues());
	}, [name, register, getValues, setValue]);

	return (
		<>
			<FormSelect //TODO multiselect
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				key={`${name}.${BlockPath.Value}`}
				hidden={isEditing}
				label='Choose Labels'
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.Label}
				hidden={!isEditing}
			/>
			<FormMultiInput //TODO multiselect
				{ ...restProps }
				name={`${name}.${BlockPath.Options}`}
				key={`${name}.${BlockPath.Options}`}
				multiple
				hidden={!isEditing}
				label='Choose Labels'
			/>
		</>
	);
};
