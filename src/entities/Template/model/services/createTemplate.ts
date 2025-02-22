import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { showErrorNotification, showSuccessNotification } from 'shared/lib/helpers/notification';

import { Template } from '../types/Template';
import { fetchTemplates } from './fetchTemplates';

export const createTemplate = createAsyncThunk<Template, Template, ThunkConfig<string>>(
  'template/createTemplate',
  async (formData, thunkApi) => {
    const { extra, rejectWithValue, dispatch } = thunkApi;

    //const formData = getTemplate(getState());

    try {
      const response = await extra.api.post<Template>('/template', formData);

      if (!response.data) {
        throw new Error();
      }

      dispatch(fetchTemplates());

      showSuccessNotification({ message: 'Новый шаблон создан' });

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
