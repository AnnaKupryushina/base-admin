import { useContext } from 'react';

import { FormCheckBox, FormInput } from 'shared/ui/Form';
import { ValidationPath } from 'shared/ui/Form/types';

import { EditingContext } from '../../context';
import { Status } from '../../../../model/types/Status';
import { Labels } from '../../../../model/types/Labels';

export interface Validation {
	required?: boolean;
	minLength?: number;
	maxLength?: number;
}

interface ValidationProps {
	name: string;
    validation: Validation;
}

export const Validation = ({ name, validation }: ValidationProps) => {
	const { status } = useContext(EditingContext);

	return (
		<>
			{validation.required &&
				<FormCheckBox
					name={`${name}.${ValidationPath.Required}`}
					label={Labels.Required}
					hidden={status !== Status.Editing}
				/>
			}
			{/* {validation.length &&
				<FormInput
					name={`${name}.${ValidaionPath.MaxLength}`}
					label='введите максимальную длину значения'
					defaultValue={150}
					hidden={status !== Status.Editing}
				/>
			} */}
		</>
	);
};
