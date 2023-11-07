import { forwardRef, RefObject } from 'react';
import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/Select';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps extends Omit<SelectProps, 'label' | 'options' | 'size'> {
	name: string;
	label?: string;
	options?: SelectItem[];
	isRegister?: boolean;
}

export const FormSelectBase = ({
	name,
	label,
	options,
	onChange,
	isRegister = true,
	...rest
}: FormSelectProps,
ref: RefObject<HTMLSelectElement>): JSX.Element => {
	const { getValues, register } = useFormContext();

	return (
		<Select
			{...rest}
			{...isRegister ? register(name) : {}}
			onChange={onChange}
			disabled={rest.disabled}
			ref={ref}
			label={label ?? getLabel(getValues, name)}
			options={options ?? getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};

export const FormSelect = forwardRef(FormSelectBase);
