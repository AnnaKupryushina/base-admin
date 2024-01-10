import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { OptionValue } from 'shared/ui/Select/type';

import { RadioGroup, RadioGroupProps } from '../../Radio/RadioGroup/RadioGroup';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormRadioGroupProps<T extends OptionValue> extends RadioGroupProps<T> {
	name: string;
	label?: string;
	isRegister?: boolean;
	formPath?: string;
}

export const FormRadioGroup = <T extends OptionValue>({
	name,
	label,
	formPath,
	isRegister = true,
	className,
	options,
	...rest
}: FormRadioGroupProps<T>): JSX.Element => {
	const { control, register, getValues, formState: { errors }, trigger } = useFormContext();

	const path = `${formPath}.` ?? name;

	return (
		isRegister
			? <Controller
				name={name}
				control={control}
				render={({ field, fieldState: { error } }) => {
					return (
						<RadioGroup
							{...rest}
							{...register(name)}
							{...field}
							onChange={(value: string) => {
								field.onChange(value);
								trigger();
							}}
							label={label ?? getLabel(getValues, path)}
							error={error?.message}
							className={cn(className, { [cls.indents]: !rest.hidden })}
							options={options ?? getValues(`${getSubstrBeforeLastDot(path)}.${BlockPath.Options}`)}
						/>
					);
				}}
			/>
			: 	<RadioGroup
				{...rest}
				onChange={undefined}
				label={label ?? getLabel(getValues, path)}
				error={errors?.[name]?.message as string}
				className={cn(className, { [cls.indents]: !rest.hidden })}
				options={options ?? getValues(`${getSubstrBeforeLastDot(path)}.${BlockPath.Options}`)}
			/>
	);
};
