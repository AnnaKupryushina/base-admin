import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';

import { CheckBox, CheckBoxProps } from '../../CheckBox/CheckBox';
import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { BlockPath } from '../types';

export interface FormCheckBoxProps extends CheckBoxProps {
	name: string;
	label?: string;
}

const FormCheckBoxBase = ({
	name,
	label,
	...rest
}: FormCheckBoxProps,
ref: RefObject<HTMLInputElement>): JSX.Element => {
	const { control, register, getValues } = useFormContext();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => {
				return (
					<CheckBox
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

export const FormCheckBox = forwardRef(FormCheckBoxBase);
