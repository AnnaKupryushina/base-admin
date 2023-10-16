import { useContext, useEffect } from 'react';
import { useFormContext } from 'react-hook-form';

import { BlockPath, FormSelect } from 'shared/ui/Form';

import { blockTypesOptions } from '../FieldsGroup/constants';
import { BlockType } from '../../model/types/Template';
import { EditingContext } from '../FieldsGroup/context';

export const ChangeBlockTypeSelect = ({ name, defaultValue, hidden }: { name: string, defaultValue: BlockType, hidden: boolean }) => {
	const { index, setOrder } = useContext(EditingContext);
	const { setValue } = useFormContext();

	const path = `${name}.${BlockPath.Type}`;

	const onChange = (value: string) => {
		setOrder((order: [string, string][]) => order.map(([key, type], i: number) =>  [key, i === index ? value: type]));
	};

	useEffect(() => {
		setValue(path, defaultValue);
	}, [defaultValue, path, setValue]);

	return (
		<FormSelect
			name={path}
			key={path}
			options={blockTypesOptions}
			label={'Тип блока'}
			defaultValue={defaultValue}
			hidden={hidden}
			onChange={onChange}
		/>
	);
};
