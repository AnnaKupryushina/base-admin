import { ReactElement, useContext } from 'react';

import { EditingContext } from './context';

interface EditGenericComponentProps {
    layout: ReactElement | null;
    editor: ReactElement | null;
}

export const EditQenericComponent = ({
	layout,
	editor,
}: EditGenericComponentProps) => {
	const isEditing = useContext(EditingContext);

	return isEditing ? editor : layout;
};
