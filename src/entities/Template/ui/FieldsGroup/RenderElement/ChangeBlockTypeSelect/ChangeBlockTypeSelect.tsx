import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { BlockPath, ControlledFormSelect } from 'shared/ui/Form';

import { BlockType } from '../../../../model/types/Template';
import { blockTypesOptions } from '../../constants';

interface ChangeBlockTypeSelectProps {
	name: string;
	defaultValue: BlockType;
	hidden: boolean;
}

export const ChangeBlockTypeSelect = ({ name, defaultValue, hidden }: ChangeBlockTypeSelectProps) => {
	const { setValue } = useFormContext();

	const path = `${name}.${BlockPath.Type}`;

	useEffect(() => {
		setValue(path, defaultValue); //, { shouldValidate: true, shouldTouch: true }
	}, [defaultValue, path, setValue]);

	return (
		<ControlledFormSelect //change to uncontrolled
			name={path}
			label='Тип блока'
			defaultValue={defaultValue}
			options={blockTypesOptions}
			hidden={hidden}
			removeEmpty
		/>
	);
};
