import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { Input, InputProps } from '../../Input/ControlledInput';
import { Input as UncontrolledInput } from '../../Input/UncontrolledInput';
import { getLabel, getValidation } from '../utils';

import cls from '../Form.module.scss';

export interface FormInputProps extends InputProps {
	name: string;
	label?: string;
	isRegister?: boolean;
}

export const FormInput = ({
	name,
	label,
	className,
	isRegister = true,
	...rest
}: FormInputProps): JSX.Element => {
	const { control, register, getValues, formState: { errors }, trigger } = useFormContext();

	//console.log(errors);

	return (
		(isRegister ?
			<Controller
				name={name}
				control={control}
				render={({ field, fieldState: { error } }) => {
					//trigger();

					return (
						<Input
							{...rest}
							{...register(name)}
							{...field}
							label={label ?? getLabel(getValues, name)}
							error={error?.message}
							className={cn(className, { [cls.indents]: !rest.hidden })}
						/>
					);
				}}
			/>
			: 	<UncontrolledInput
				{...rest}
				onChange={undefined}
				label={label ?? getLabel(getValues, name)}
				error={errors?.[name]?.message as string}
				className={cn(className, { [cls.indents]: !rest.hidden })}
			/>

		)
	);
};
