import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';

import { Input, InputProps } from '../../Input/Input';
import { BlockPath } from '../types';

import cls from '../Form.module.scss';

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
			render={({ field, fieldState: { error } }) => (
				<Input
					{...rest}
					{...register(name)}
					{...field}
					ref={ref}
					label={label ?? getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Label}`)}
					error={error?.message}
					className={cn({ [cls.indents]: !rest.hidden })}
				/>
			)}
		/>
	);
};

export const FormMultiInput = forwardRef(FormMultiInputBase);
