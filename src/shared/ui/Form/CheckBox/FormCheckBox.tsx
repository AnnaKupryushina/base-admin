import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { CheckBox, CheckBoxProps } from '../../CheckBox/CheckBox';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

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
			render={({ field, fieldState: { error } }) => (
				<CheckBox
					{...rest}
					{...register(name)}
					{...field}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					error={error?.message}
					className={cn({ [cls.indents]: !rest.hidden })}
				/>
			)}
		/>
	);
};

export const FormCheckBox = forwardRef(FormCheckBoxBase);
