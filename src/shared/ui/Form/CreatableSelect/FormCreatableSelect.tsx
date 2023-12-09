import { forwardRef, RefObject } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import cn from 'classnames';
import Select from 'react-select/dist/declarations/src/Select';

import { CreatableSelect, CreatableSelectProps } from '../../Select/CreatableSelect/CreatableSelect';
import { getLabel, getValidation } from '../utils';

import cls from '../Form.module.scss';

export interface FormSelectProps extends CreatableSelectProps {
	name: string;
	label?: string;
	hidden: boolean;
	isMulti?: boolean;
	isRegister?: boolean;
}

const FormMultiSelectBase = ({
	name,
	label,
	hidden,
	isRegister = true,
	...rest
}: FormSelectProps,
ref: RefObject<Select>): JSX.Element => {
	const { control, getValues } = useFormContext();

	return (
		<>
			{isRegister
				? 	<Controller
					name={name}
					control={control}
					rules={getValidation(getValues, name)}
					defaultValue={[]}
					render={({ field, fieldState: { error } }) => (
						<CreatableSelect
							{...rest}
							{...field}
							label={label ?? getLabel(getValues, name)}
							error={error?.message}
							className={cn({ [cls.indents]: !hidden })}
							hidden={hidden}
						/>
					)}
				/>
				: <CreatableSelect
					{...rest}
					ref={ref}
					label={label ?? getLabel(getValues, name)}
					//error={error?.message}
					className={cn({ [cls.indents]: !hidden })}
					hidden={hidden}
				/>
			}
		</>
	);
};

export const FormMultiSelect = forwardRef(FormMultiSelectBase);
