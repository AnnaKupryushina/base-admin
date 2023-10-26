import { useContext } from 'react';

import { BlockPath, FormSelect } from 'shared/ui/Form';

import { blockTypesOptions } from '../FieldsGroup/constants';
import { BlockType } from '../../model/types/Template';
import { EditingContext } from '../FieldsGroup/context';

export const ChangeBlockTypeSelect = ({ name, defaultValue, hidden }: { name: string, defaultValue: BlockType, hidden: boolean }) => {
	const { index, setOrder } = useContext(EditingContext);

	const onChange = (value: string) => {
		setOrder((order: [string, string][]) => order.map(([key, type], i: number) =>  [key, i === index ? value: type]));
	};

	return (
		<FormSelect
			name={`${name}.${BlockPath.Type}`}
			key={`${name}.${BlockPath.Type}`}
			options={blockTypesOptions}
			label={'Тип блока'}
			defaultValue={defaultValue}
			hidden={hidden}
			onChange={onChange}
		/>
	);
};
