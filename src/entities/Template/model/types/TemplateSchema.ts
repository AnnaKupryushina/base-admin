import { Template } from './Template';

export interface TemplateSchema {
	isLoading: boolean;
	error?: string;
	data: Template;
}

export interface TemplatesSchema {
	isLoading: boolean;
	error?: string;
	data: Template[];
}
