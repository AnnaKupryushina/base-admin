import { useFormContext } from 'react-hook-form';
import cn from 'classnames';

import { getSubstrBeforeLastDot } from 'shared/lib/helpers/string/getSubstrBeforeDot';
import { OptionValue, SelectItem } from 'shared/ui/Select/type';

import { Select, SelectProps } from '../../Select/UncontrolledSelect';
import { BlockPath } from '../types';
import { getLabel, getValidation } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps<T extends OptionValue> extends Omit<SelectProps<T>, 'label' | 'options' | 'size'> {
	name: string;
	label?: string;
	options?: SelectItem<T>[];
	isRegister?: boolean;
}

export const FormSelect = <T extends OptionValue>({
	name,
	label,
	options,
	isRegister = true,
	...rest
}: FormSelectProps<T>): JSX.Element => {
	const { getValues, register } = useFormContext();

	return (
		<Select
			{...rest}
			{...isRegister ? register(name, getValidation(getValues, name)) : {}} //TODO fix as other
			label={label ?? getLabel(getValues, name)}
			options={options ?? getValues(`${getSubstrBeforeLastDot(name)}.${BlockPath.Options}`)}
			//error={error?.message}
			className={cn({ [cls.indents]: !rest.hidden })}
		/>
	);
};
