import { createSelector } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { Template, TemplateTitle } from './types/Template';

export const initial: Template = {
	id: 0,
	title: '',
	order: [] as string[],
	fields: {},
};

// export const initialTitle: TemplateTitle = {
// 	id: 0,
// 	title: '',
// };

export const getTemplate = createSelector(
	(state: StateSchema) => state.template?.data,
	(state) => state ??  { ...initial },
);

export const getTemplatelsIsLoading = (state: StateSchema) => state.template?.isLoading || false;

export const getTemplateError = (state: StateSchema) => state.template?.error;


export const getTemplateslsIsLoading = (state: StateSchema) => state.templatesPage.isLoading || false;

export const getTemplatesError = (state: StateSchema) => state.templatesPage?.error;

export const getDocumentslsIsLoading = (state: StateSchema) => state.documents.isLoading || false;

export const getDocumentsError = (state: StateSchema) => state.documents.error;
