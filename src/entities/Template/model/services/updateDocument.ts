import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { showErrorNotification, showSuccessNotification } from 'shared/lib/helpers/notification/showNotification';

import { Block } from '../types/Template';

type Data = Record<string, Record<string, Block> | string | number>;

export const updateDocument = createAsyncThunk<Data, Data, ThunkConfig<string>>(
  'document/updateDocument',
  async (data, thunkApi) => {
    const { extra, rejectWithValue, dispatch } = thunkApi;

    try {
      const response = await extra.api.put<Data>(`/request?templateId=${data.templateId}`, data.fields);

      if (!response.data) {
        throw new Error();
      }

      showSuccessNotification({ message: 'Документ обновлен' });

      //dispatch(fetchDocuments());

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
