import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';

import { Template } from '../types/Template';

export const fetchTemplate = createAsyncThunk<Template, number, ThunkConfig<string>>(
  'template/fetchTemplate',
  async (templateId, thunkApi) => {
    const { extra, rejectWithValue } = thunkApi;

    try {
      const response = await extra.api.get<Template>(`/template/${templateId}`);

      if (!response.data) {
        throw new Error();
      }

      return response.data;
    } catch (e) {
      return rejectWithValue(e.message);
    }
  },
);
