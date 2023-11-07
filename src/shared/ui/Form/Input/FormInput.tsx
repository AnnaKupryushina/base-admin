import { RefObject, forwardRef } from 'react';

import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { Input, InputProps } from '../../Input/Input';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormInputProps extends InputProps {
	name: string;
	label?: string;
	isRegister?: boolean;
}

const FormInputBase = ({
	name,
	label,
	className,
	onChange,
	isRegister = true,
	...rest
}: FormInputProps, ref: RefObject<HTMLInputElement>): JSX.Element => {
	const { register, getValues } = useFormContext();

	return (
		<Input
			{...rest}
			{...isRegister ? register(name) : {}}
			label={label ?? getLabel(getValues, name)}
			//error={error?.message}
			className={cn(className, { [cls.indents]: !rest.hidden })}
			onChange={onChange}
			ref={ref}
		/>
	);
};

export const FormInput = forwardRef(FormInputBase);
