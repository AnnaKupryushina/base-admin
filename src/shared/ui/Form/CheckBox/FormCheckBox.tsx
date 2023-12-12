import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { UncontrolledCheckBox as CheckBox, CheckBoxProps } from '../../CheckBox/UncontrolledCheckbox';
import { getLabel, getValidation } from '../utils';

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
	...rest
}: FormCheckBoxProps) => {
	const { register, getValues } = useFormContext();

	return (
		<CheckBox
			{...rest}
			{...isRegister ? register(name, getValidation(getValues, name)) : {}} //TODO fix as other
			label={label ?? getLabel(getValues, name)}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};
