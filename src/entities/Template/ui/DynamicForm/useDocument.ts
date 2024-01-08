import { useCallback } from 'react';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import { FormData } from '../../model/types/FormData';
import { useTemplate } from './useTemplate';
import { updateDocument } from '../../model/services/updateDocument';
import { createDocument } from '../../model/services/createDocument';

export const useDocument = (
	templateId: string,
	documentId?: string,
) => {
	const dispatch = useAppDispatch();

	const { methods, initialValues } = useTemplate(templateId);

	const isUpdate = +documentId;

	const saveInfo = useCallback(() => {
		const event = isUpdate ? updateDocument : createDocument;

		methods.handleSubmit(async (data: FormData) => {
			const dataWithTemplateId = { ...data.values, templateId };
			const implementationValuesWithId = isUpdate ? { ...dataWithTemplateId, id: documentId } : dataWithTemplateId;

			dispatch(event(implementationValuesWithId));
		})();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dispatch, documentId, isUpdate, methods.handleSubmit, templateId]);

	return {
		methods,
		saveInfo,
		initialValues,
	};
};
