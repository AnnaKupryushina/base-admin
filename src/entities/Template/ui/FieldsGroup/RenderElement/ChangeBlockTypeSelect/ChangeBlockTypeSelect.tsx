import { useContext, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { BlockPath, ControlledFormSelect } from 'shared/ui/Form';

import { BlockType } from '../../../../model/types/Template';
import { blockTypesOptions } from '../../constants';
import { EditingContext } from '../../context';

export const ChangeBlockTypeSelect = ({ name, defaultValue, hidden }: { name: string, defaultValue: BlockType, hidden: boolean }) => {
	const { index, setOrder } = useContext(EditingContext);
	const { setValue } = useFormContext();

	const path = `${name}.${BlockPath.Type}`;

	const onChange = (value: string) => {
		setOrder((order: [string, BlockType][]) => order.map(([key, type], i: number) => [key, i === index ? value : type]));
	};

	useEffect(() => {
		setValue(path, defaultValue);
	}, [defaultValue, path, setValue]);

	return (
		<ControlledFormSelect
			name={path}
			label='Тип блока'
			defaultValue={defaultValue}
			options={blockTypesOptions}
			onChange={onChange}
			hidden={hidden}
		/>
	);
};
