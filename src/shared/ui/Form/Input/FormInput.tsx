import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { Input, InputProps } from '../../Input/UncontrolledInput';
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
	const { register, getValues, formState: { errors } } = useFormContext();

	//console.log(getValidation(getValues, name));
	//console.log(errors);

	return (
		<Input
			{...rest}
			{...isRegister ? register(name, getValidation(getValues, name)) : {}}
			label={label ?? getLabel(getValues, name)}
			error={errors?.[name]?.message}
			className={cn(className, { [cls.indents]: !rest.hidden })}
		/>
	);
};
