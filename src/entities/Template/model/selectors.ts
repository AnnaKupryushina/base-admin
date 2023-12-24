import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

export const getTemplates = (state: StateSchema) => state.templatesPage?.templates ?? [];

export const getTemplatesSelect = (state: StateSchema) => state.templatesPage?.templates.map(element => ({ value: +element.id, label: element.title })) ?? [];

export const getTemplate = (state: StateSchema) => state.template?.data ?? {
	id: 0,
	title: '',
	order: [] as string[],
	fields: {},
};

export const getTemplatelsIsLoading = (state: StateSchema) => state.template?.isLoading || false;

export const getTemplateError = (state: StateSchema) => state.template?.error;
