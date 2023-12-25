import { EntityState } from '@reduxjs/toolkit';

import { Template } from './Template';

export interface TemplateSchema {
	isLoading: boolean;
	error?: string;
	data: Template;
}

export interface TemplatesSchema  extends EntityState<Template> {
	isLoading: boolean;
	error?: string;
}
