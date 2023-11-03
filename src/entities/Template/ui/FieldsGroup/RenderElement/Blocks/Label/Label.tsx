import { useContext, useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { BlockPath, FormMultiSelect } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../../context';
import { BlockType } from '../../../../../model/types/Template';
import { Labels } from '../../../../../model/types/Labels';
import { Status } from '../../../../../model/types/Status';

interface LabelProps {
	name: string;
}

export const Label = ({
	name,
	...restProps
}: LabelProps) => {
	const { register, getValues, setValue } = useForm();

	const { status } = useContext(EditingContext);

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
				hidden={status === Status.Editing}
				isDisabled={status === Status.Preview}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.Label}
				hidden={status !== Status.Editing}
			/>
			<FormMultiSelect
				{ ...restProps }
				name={`${name}.${BlockPath.Options}`}
				label={Labels.ChooseLabels}
				initialOptions={[]}
				isMulti={true}
				hidden={status !== Status.Editing}
			/>
		</>
	);
};
