import { useState, useEffect } from 'react';
import Toggle from 'shared/ui/Toggle/Toggle';

import cls from './CheckBox.module.scss';

interface NestedItem {
	title?: string;
	name?: string;
	nested?: NestedItem[];
}

interface NestedCheckBoxProps {
	label?: string;
	nested?: NestedItem[];
	checked?: boolean;
	onChange?: (checked: boolean) => void;
	numericPrefix?: string;
}

export const NestedCheckBox = ({ label, nested, checked: propChecked, onChange, numericPrefix = '' }: NestedCheckBoxProps) => {
	const [checked, setChecked] = useState(propChecked || false);

	useEffect(() => {
		setChecked(propChecked || false);
	}, [propChecked]);

	const handleToggle = () => {
		const newChecked = !checked;
		setChecked(newChecked);
		if (onChange) {
			onChange(newChecked);
		}
	};

	return (
		<div className={cls.nestedWrapper}>
			<div className={cls.nestedElement}>
				<label>
					{numericPrefix && <span className={cls.prefix}>{numericPrefix + '.'}</span>}
					{label}
				</label>
				<Toggle checked={checked} onChange={handleToggle} />
			</div>
			{nested && nested.map((item, index) => (
				<NestedCheckBox
					key={index}
					label={item.title}
					nested={item.nested}
					checked={checked}
					numericPrefix={numericPrefix ? `${numericPrefix}.${index + 1}` : `${index + 1}`}
				/>
			))}
		</div>
	);
};

