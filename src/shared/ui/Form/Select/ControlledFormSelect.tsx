import { useFormContext, useController } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { OptionValue, SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/ControllesSelect';
import { BlockPath } from '../types';
import { getLabel } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps<T extends OptionValue> extends Omit<SelectProps<T>, 'label' | 'options' | 'size'> {
	name: string;
	label?: string;
	options?: SelectItem<T>[];
}

export const FormSelect = <T extends OptionValue>({
	name,
	label,
	options,
	...rest
}: FormSelectProps<T>): JSX.Element => {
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
