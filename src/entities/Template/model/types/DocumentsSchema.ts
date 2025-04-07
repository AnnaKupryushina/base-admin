import { EntityState } from '@reduxjs/toolkit';

import { PageAble } from 'shared/models/Pageable';

import { Document } from './Document';

export interface DocumentSchema {
  isLoading: boolean;
  error?: string;
  data: Document;
}

export interface DocumentsSchema extends EntityState<Document> {
  pageable: PageAble;
  isLoading: boolean;
  error?: string;
}
