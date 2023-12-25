import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { BlockPath, ControlledFormSelect } from 'shared/ui/Form';

import { BlockType } from '../../../../../model/types/Template';
import { blockTypesOptions } from '../../constants';

interface ChangeBlockTypeSelectProps {
	name: string;
	defaultValue: BlockType;
	hidden: boolean;
	isRegister: boolean;
}

export const ChangeBlockTypeSelect = ({ name, defaultValue, hidden, isRegister }: ChangeBlockTypeSelectProps) => {
	const { setValue } = useFormContext();

	const path = `${name}.${BlockPath.Type}`;

	useEffect(() => {
		setValue(path, defaultValue);
	}, [defaultValue, path, setValue]);

	return (
		<ControlledFormSelect<BlockType>
			name={path}
			label='Тип блока'
			defaultValue={defaultValue}
			options={blockTypesOptions}
			hidden={hidden}
			removeEmpty
			isRegister={isRegister}
		/>
	);
};
