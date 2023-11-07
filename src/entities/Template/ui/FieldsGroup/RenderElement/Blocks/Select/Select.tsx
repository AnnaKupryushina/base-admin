import { useContext } from 'react';

import { FormSelect, FormMultiSelect, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { EditingContext } from '../../../context';
import { BlockType } from '../../../../../model/types/Template';
import { Labels } from '../../../../../model/types/Labels';
import { Status } from '../../../../../model/types/Status';

interface SelectProps {
	name: string;
}

export const Select = ({
	name,
	...restProps
}: SelectProps) => {
	const { status } = useContext(EditingContext);

	return (
		<>
			<FormSelect
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				hidden={status === Status.Editing}
				disabled={status === Status.Preview}
				isRegister={status === Status.User}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.Select}
				hidden={status !== Status.Editing}
			/>
			<FormMultiSelect
				label={Labels.Label}
				name={`${name}.${BlockPath.Label}`}
				initialOptions={[]}
				hidden={status !== Status.Editing}
			/>
			<FormMultiSelect
				label={Labels.Options}
				name={`${name}.${BlockPath.Options}`}
				initialOptions={[]}
				isMulti={true}
				hidden={status !== Status.Editing}
			/>
		</>
	);
};
