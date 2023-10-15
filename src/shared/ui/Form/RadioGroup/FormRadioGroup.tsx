import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext, useWatch } from 'react-hook-form';

import { RadioGroup, RadioGroupProps } from '../../Radio/RadioGroup/RadioGroup';
import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { convertStringToArray } from 'shared/lib/helpers/string/convertStringToArray';
import { BlockPath } from '../types';

export interface FormRadioGroupProps extends RadioGroupProps {
	name: string;
	label?: string;
}

const FormRadioGroupBase = ({
	name,
	label,
	...rest
}: FormRadioGroupProps,
ref: RefObject<HTMLInputElement>): JSX.Element => {
	const { control, register, getValues } = useFormContext();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => {
				return (
					<RadioGroup
						{...rest}
						{...register(name)}
						{...field}
						ref={ref}
						label={label ?? getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Label}`)}
						options={convertStringToArray(getValues(`${getSubstrBeforeDot(name)}.options`))}
						error={error?.message}
					/>
				);
			}}
		/>
	);
};

export const FormRadioGroup = forwardRef(FormRadioGroupBase);
