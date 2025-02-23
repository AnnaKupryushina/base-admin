import { EntityState } from '@reduxjs/toolkit';

import { PageAble } from 'shared/models/Pageable';

import { Template, TemplateTitle } from './Template';

export interface TemplateSchema {
  isLoading: boolean;
  error?: string;
  data: Template;
}

export interface TemplatesSchema extends EntityState<Template> {
  data: Template[];
  //pageable: PageAble;
  isLoading: boolean;
  error?: string;
}

export interface TemplatesTitleSchema {
  allTemplates: EntityState<TemplateTitle>;
  activeTemplates: EntityState<TemplateTitle>;
  isLoading: boolean;
  error?: string;
}
