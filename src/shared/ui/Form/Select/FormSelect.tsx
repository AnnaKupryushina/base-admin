import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { OptionValue, SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/UncontrolledSelect';
import { Select as SelectC } from '../../Select/ControllesSelect';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps<T extends OptionValue> extends Omit<SelectProps<T>, 'label' | 'options' | 'size'> {
	name: string;
	label?: string;
	options?: SelectItem<T>[];
	isRegister?: boolean;
	formPath?: string;
}

export const FormSelect = <T extends OptionValue>({
	name,
	label,
	formPath,
	options,
	isRegister = true,
	...rest
}: FormSelectProps<T>): JSX.Element => {
	const { getValues, register, control, trigger } = useFormContext();

	const path = `${formPath}.` ?? name;

	return (
		isRegister
			? <Controller
				name={name}
				control={control}
				render={({ field, fieldState: { error } }) => {
					return (
						<SelectC
							{...rest}
							{...register(name)}
							{...field}
							label={label ?? getLabel(getValues, path)}
							options={options ?? ['', ...getValues(`${getSubstrBeforeLastDot(path)}.${BlockPath.Options}`)]}
							//error={error?.message}
							className={cn({ [cls.indents]: !rest.hidden })}
							onChange={(value: string) => {
								field.onChange(value);
								trigger();
							}}
						/>
					);}}
			/>
			: <Select
				{...rest}
				label={label ?? getLabel(getValues, path)}
				onChange={undefined}
				options={options ?? ['', ...getValues(`${getSubstrBeforeLastDot(path)}.${BlockPath.Options}`)]}
				//error={error?.message}
				className={cn({ [cls.indents]: !rest.hidden })}
			/>
	);
};
