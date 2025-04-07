import { AxiosError } from 'axios';

import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { showErrorNotification, showSuccessNotification } from 'shared/lib/helpers/notification/showNotification';

import { Block } from '../types/Template';

type Data = Record<string, Record<string, Block> | string>;

export const createDocument = createAsyncThunk<Data, Data, ThunkConfig<string>>(
  'document/createDocument',
  async (data, thunkApi) => {
    const { extra, rejectWithValue } = thunkApi;

    try {
      const response = await extra.api.post<Data>(`/request?templateId=${data.templateId}`, data.fields);

      if (!response.data) {
        throw new Error();
      }

      showSuccessNotification({ message: 'Новый документ создан' });

      //dispatch(fetchDocuments());

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
