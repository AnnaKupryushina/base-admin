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

export interface TemplatesTitleSchema extends EntityState<TemplateTitle> {
  data: TemplateTitle[];
  isLoading: boolean;
  error?: string;
}
