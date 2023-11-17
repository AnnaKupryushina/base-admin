import { useContext } from 'react';
import { useFormContext } from 'react-hook-form';

import { FormCheckBox } from 'shared/ui/Form';
import { ValidaionPath } from 'shared/ui/Form/types';

import { EditingContext } from '../../context';
import { Status } from '../../../../model/types/Status';

interface Validation {
	required?: boolean;
	length?: string;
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
					name={`${name}.${ValidaionPath.Required}`}
					label='обязательный блок'
					hidden={status !== Status.Editing}
				/>
			}
		</>
	);
};
