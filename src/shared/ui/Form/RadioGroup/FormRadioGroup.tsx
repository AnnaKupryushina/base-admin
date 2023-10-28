import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';

import { RadioGroup, RadioGroupProps } from '../../Radio/RadioGroup/RadioGroup';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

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
			render={({ field, fieldState: { error } }) => (
				<RadioGroup
					{...rest}
					{...register(name)}
					{...field}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					options={getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Options}`)}
					error={error?.message}
					className={cn({ [cls.indents]: !rest.hidden })}
				/>
			)}
		/>
	);
};

export const FormRadioGroup = forwardRef(FormRadioGroupBase);
