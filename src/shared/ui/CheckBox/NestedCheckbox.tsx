import React, { useRef } from 'react';

import { UncontrolledCheckBox, CheckBoxProps } from './UncontrolledCheckbox';
import { useToggle } from 'shared/lib/hooks/useToggle';

interface NestedItem {
	title?: string;
	name?: string;
	nested?: NestedItem[];
}

interface NestedCheckBoxProps extends CheckBoxProps {
	nested?: NestedItem[];
}

export const NestedCheckBox: React.FC<NestedCheckBoxProps> = ({ label, name, nested, ...rest }) => {

	const checkboxRef = useRef<HTMLInputElement>(null);
	const [isChecked, toggleCheckbox] = useToggle(false);

	return (
		<div style={{ marginLeft: '20px' }}>
			<UncontrolledCheckBox label={label} name={name} ref={checkboxRef} onChange={toggleCheckbox} {...rest} />
			{isChecked && nested && (
				<div>
					{nested.map((item) => (
						<NestedCheckBox key={item.name} label={item.title} nested={item.nested}/>
					))}
				</div>
			)}
		</div>
	);
};

