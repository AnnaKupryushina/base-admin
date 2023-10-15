import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Select, SelectProps } from '../../Select/Select';
import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { convertStringToArray } from 'shared/lib/helpers/string/convertStringToArray';
import { SelectItem } from 'entities/Template/ui/FieldsGroup/ChooseElementModal/ChooseElementTypeModal';
import { BlockPath } from '../types';

export interface FormSelectProps extends Omit<SelectProps, 'label' | 'options' | 'size'> {
	name: string;
	label?: string;
	options?: SelectItem[];
}

const FormSelectBase = ({
	name,
	label,
	options,
	onChange,
	...rest
}: FormSelectProps,
ref: RefObject<HTMLSelectElement>): JSX.Element => {
	const { control, register, getValues } = useFormContext();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => {
				return (
					<Select
						{...rest}
						{...register(name)}
						{...field}
						onChange={(value) => {
							field.onChange(value);
							onChange?.(value);
						}}
						ref={ref}
						label={label ?? getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Label}`)}
						options={options ?? convertStringToArray(getValues(`${getSubstrBeforeDot(name)}.options`))}
						error={error?.message}
					/>
				);
			}}
		/>
	);
};

export const FormSelect = forwardRef(FormSelectBase);
