import { useContext } from 'react';

import { FormInput, FormTextEditor, BlockPath } from 'shared/ui/Form';

import { ChangeBlockTypeSelect } from '../../ChangeBlockTypeSelect/ChangeBlockTypeSelect';
import { BlockType } from '../../../model/types/Template';
import { EditingContext } from '../../FieldsGroup';

interface TextBlockProps {
	name: string;
}

export const TextBlock = ({
	name,
	...restProps
}: TextBlockProps) => {
	const { isEditing } = useContext(EditingContext);

	return (
		<>
			<FormTextEditor
				{ ...restProps }
				name={`${name}.${BlockPath.Value}`}
				key={`${name}.${BlockPath.Value}`}
				hidden={isEditing}
			/>
			<ChangeBlockTypeSelect
				name={name}
				defaultValue={BlockType.TextEditor}
				hidden={!isEditing}
			/>
			<FormInput
				label='Placeholder'
				name={`${name}.${BlockPath.Label}`}
				key={`${name}.${BlockPath.Label}`}
				hidden={!isEditing}
			/>
		</>
	);
};
