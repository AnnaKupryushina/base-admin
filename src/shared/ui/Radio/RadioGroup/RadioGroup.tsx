import { InputHTMLAttributes, RefObject, forwardRef, useState } from 'react';
import cn from 'classnames';

import { SelectItem } from 'shared/ui/Select/type';

import { Radio } from '../Radio';

import cls from '../Radio.module.scss';
import { Error } from 'shared/ui/Error/Error';

export interface RadioGroupProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
	className?: string;
	label?: string;
	error?: string;
	options?: SelectItem[];
}

export const RadioGroup = forwardRef(({
	className,
	label,
	error,
	options = [],
	name,
	hidden,
	...otherProps
}: RadioGroupProps, ref: RefObject<HTMLInputElement>) => {
	const [checkedValue, setValue] = useState<string | number>('');

	return (
		<div className={cn(className, { [cls.hidden]: hidden })}>
			<legend>{label}</legend>
			<>
				{options.map(({ value }) => (
					<Radio
						{...otherProps}
						key={value}
						name={name}
						value={value}
						label={`${value}`}
						checked={value === checkedValue}
						onChange={() => setValue(value)}
						ref={ref}
					/>
				))}
			</>
			<Error error={error} />
		</div>
	);
});
