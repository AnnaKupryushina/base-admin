import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { SelectItem } from 'entities/Template/ui/FieldsGroup/ChooseElementModal/ChooseElementTypeModal';

import { Select, SelectProps } from '../../Select/Select';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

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

	//console.log(rest);

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => (
				<Select
					{...rest}
					{...register(name)}
					{...field}
					onChange={(value) => {
						field.onChange(value);
						onChange?.(value);
					}}
					disabled={field.disabled || rest.disabled}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					options={options ?? getValues(`${getSubstrBeforeDot(name)}.${BlockPath.Options}`)}
					error={error?.message}
					className={cn({ [cls.indents]: !rest.hidden })}
				/>
			)}
		/>
	);
};

export const FormSelect = forwardRef(FormSelectBase);
