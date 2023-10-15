import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

import { Input, InputProps } from '../../Input/Input';
import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { BlockPath } from '../types';

export interface FormInputProps extends InputProps {
	name: string;
	label?: string;
}

const FormMultiInputBase = ({
	name,
	label,
	...rest
}: FormInputProps,
ref: RefObject<HTMLInputElement>): JSX.Element => {
	const { control, register, getValues } = useFormContext();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => {
				return (
					<Input
						{...rest}
						{...register(name)}
						{...field}
						ref={ref}
						label={label ?? getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Label}`)}
						error={error?.message}
					/>
				);
			}}
		/>
	);
};

export const FormMultiInput = forwardRef(FormMultiInputBase);
