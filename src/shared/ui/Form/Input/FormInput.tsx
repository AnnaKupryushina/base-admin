import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { Input, InputProps } from '../../Input/UncontrolledInput';
import { getLabel } from '../utils';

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
	const { register, getValues } = useFormContext();

	return (
		<Input
			{...rest}
			{...isRegister ? register(name) : {}}
			label={label ?? getLabel(getValues, name)}
			//error={error?.message}
			className={cn(className, { [cls.indents]: !rest.hidden })}
		/>
	);
};
