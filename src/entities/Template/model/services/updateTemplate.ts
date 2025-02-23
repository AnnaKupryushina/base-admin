import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { showSuccessNotification, showErrorNotification } from 'shared/lib/helpers/notification';

import { Template } from '../types/Template';
import { FormData } from '../types/FormData';
import { fetchTemplates } from './fetchTemplates';

export const updateTemplate = createAsyncThunk<Template, Template, ThunkConfig<string>>(
  'template/updateTemplate',
  async (formData, thunkApi) => {
    const { extra, rejectWithValue, getState, dispatch } = thunkApi;

    //const formData = getTemplate(getState());

    try {
      const response = await extra.api.put<Template>(`/template/${formData?.id}`, formData);

      if (!response.data) {
        throw new Error();
      }

      showSuccessNotification({ message: 'Шаблон обновлен' });

      dispatch(fetchTemplates());

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
