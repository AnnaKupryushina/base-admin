import { forwardRef, RefObject } from 'react';
import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { CheckBox, CheckBoxProps } from '../../CheckBox/CheckBox';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormCheckBoxProps extends CheckBoxProps {
	name: string;
	label?: string;
	isRegister?: boolean;
}

const FormCheckBoxBase = ({
	name,
	label,
	isRegister = true,
	onChange,
	...rest
}: FormCheckBoxProps,
ref: RefObject<HTMLInputElement>): JSX.Element => {
	const { register, getValues } = useFormContext();

	return (
		<CheckBox
			{...rest}
			{...isRegister ? register(name) : {}}
			ref={ref}
			label={label ?? getLabel(getValues, name)}
			onChange={onChange}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};

export const FormCheckBox = forwardRef(FormCheckBoxBase);
