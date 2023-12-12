import { forwardRef, RefObject } from 'react';
import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { OptionValue } from 'shared/ui/Select/type';

import { RadioGroup, RadioGroupProps } from '../../Radio/RadioGroup/RadioGroup';
import { BlockPath } from '../types';
import { getLabel, getValidation } from '../utils';

import cls from '../Form.module.scss';

export interface FormRadioGroupProps<T extends OptionValue> extends RadioGroupProps<T> {
	name: string;
	label?: string;
	isRegister?: boolean;
}

const FormRadioGroupBase = <T extends OptionValue>({
	name,
	label,
	isRegister,
	...rest
}: FormRadioGroupProps<T>, ref: RefObject<HTMLInputElement>): JSX.Element => {
	const { register, getValues } = useFormContext();

	return (
		<RadioGroup
			{...rest}
			{...isRegister ? register(name, getValidation(getValues, name)) : {}} //TODO fix as other
			ref={ref}
			label={label ?? getLabel(getValues, name)}
			options={getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};

export const FormRadioGroup = forwardRef(FormRadioGroupBase);
