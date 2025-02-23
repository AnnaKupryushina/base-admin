import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { showErrorNotification, showSuccessNotification } from 'shared/lib/helpers/notification/showNotification';

import { Document } from '../types/Document';
import { fetchDocuments } from './fetchDocuments';

export const deleteDocument = createAsyncThunk<Document, string, ThunkConfig<string>>(
  'Document/delete',
  async (DocumentId, thunkApi) => {
    const { extra, rejectWithValue, dispatch } = thunkApi;

    try {
      const response = await extra.api.delete<Document>(`/Document/${DocumentId}`, { params: { fully: true } });

      if (response.status !== 200) {
        throw new Error();
      }

      showSuccessNotification({ message: 'Документ удален' });

      dispatch(fetchDocuments());

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
