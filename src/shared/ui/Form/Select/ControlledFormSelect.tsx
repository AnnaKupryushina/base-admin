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

export const FormSelect = ({
	name,
	label,
	options,
	...rest
}: FormSelectProps): JSX.Element => {
	const { control, getValues } = useFormContext();
	const { field } = useController({ name, control });

	return (
		<Select
			{...rest}
			{...field}
			label={label ?? getLabel(getValues, name)}
			options={options ?? getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};
