import { EntityState } from '@reduxjs/toolkit';

import { PageAble } from 'shared/models/Pageable';

import { Template } from './Template';

export interface TemplateSchema {
	isLoading: boolean;
	error?: string;
	data: Template;
}

export interface TemplatesSchema extends EntityState<Template> {
	pageable: PageAble;
	isLoading: boolean;
	error?: string;
}
