import { forwardRef, RefObject } from 'react';
import { useFormContext, useController } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/ControllesSelect';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps extends Omit<SelectProps, 'label' | 'options' | 'size'> {
	name: string;
	label?: string;
	options?: SelectItem[];
}

export const FormSelectBase = ({
	name,
	label,
	options,
	...rest
}: FormSelectProps,
ref: RefObject<HTMLSelectElement>): JSX.Element => {
	const { control, getValues } = useFormContext();
	const { field } = useController({ name, control });

	return (
		<Select
			{...rest}
			{...field}
			ref={ref}
			label={label ?? getLabel(getValues, name)}
			options={options ?? getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};

export const FormSelect = forwardRef(FormSelectBase);
