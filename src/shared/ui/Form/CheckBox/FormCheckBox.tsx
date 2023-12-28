import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { UncontrolledCheckBox, CheckBoxProps, CheckBox } from '../../CheckBox';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormCheckBoxProps extends CheckBoxProps {
	name: string;
	label?: string;
	isRegister?: boolean;
}

export const FormCheckBox = ({
	name,
	label,
	isRegister = true,
	className,
	...rest
}: FormCheckBoxProps) => {
	const { control, register, getValues, formState: { errors }, trigger } = useFormContext();

	return (
		isRegister
			? <Controller
				name={name}
				control={control}
				render={({ field, fieldState: { error } }) => {
					return (
						<CheckBox
							{...rest}
							{...register(name)}
							{...field}
							onChange={(value: string) => {
								field.onChange(value);
								trigger();
							}}
							label={label ?? getLabel(getValues, name)}
							error={error?.message}
							className={cn(className, { [cls.indents]: !rest.hidden })}
						/>
					);
				}}
			/>
			: 	<UncontrolledCheckBox
				{...rest}
				onChange={undefined}
				label={label ?? getLabel(getValues, name)}
				error={errors?.[name]?.message as string}
				className={cn(className, { [cls.indents]: !rest.hidden })}
			/>
	);
};
