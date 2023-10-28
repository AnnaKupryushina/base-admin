import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';
import Select from 'react-select/dist/declarations/src/Select';

import { CreatableSelect, CreatableSelectProps } from 'shared/ui/Select/CreatableSelect/CreatableSelect';
import { getLabel } from '../utils';


import cls from '../Form.module.scss';

export interface FormSelectProps extends CreatableSelectProps {
	name: string;
	label?: string;
	hidden: boolean;
	isMulti?: boolean;
}

const FormMultiSelectBase = ({
	name,
	label,
	hidden,
	isMulti,
	...rest
}: FormSelectProps,
ref: RefObject<Select>): JSX.Element => {
	const { control, register, getValues } = useFormContext();

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState: { error } }) => (
				<CreatableSelect
					{...rest}
					{...register(name)}
					{...field}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					//error={error?.message}
					className={cn({ [cls.indents]: !hidden })}
					hidden={hidden}
					isMulti={isMulti}
				/>
			)}
		/>
	);
};

export const FormMultiSelect = forwardRef(FormMultiSelectBase);
