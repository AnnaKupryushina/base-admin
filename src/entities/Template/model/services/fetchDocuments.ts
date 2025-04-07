import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { PageAble } from 'shared/models/Pageable';
import { showErrorNotification } from 'shared/lib/helpers/notification';
import { Pagination } from 'entities/Pagination/ui/Pagination/Pagination';

import { Document } from '../types/Document';

export interface ParamsDocument extends Pagination {
  templateId: number;
}

export interface Documents extends PageAble {
  //TODO
  content: Document[];
}

export const fetchDocuments = createAsyncThunk<Documents, ParamsDocument, ThunkConfig<string>>(
  'document/fetchDocuments',
  async (params, thunkApi) => {
    const { extra, rejectWithValue } = thunkApi;

    try {
      const response = await extra.api.get<Documents>(
        '/request',
        params
          ? {
              params,
            }
          : {},
      );

      if (!response.data) {
        throw new Error();
      }

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
