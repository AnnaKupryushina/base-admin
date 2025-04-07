import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { showErrorNotification, showSuccessNotification } from 'shared/lib/helpers/notification/showNotification';

import { Template } from '../types/Template';
import { fetchTemplates } from './fetchTemplates';

export interface ParamsTemplate {
  templateId: number;
  fully: boolean;
}

export const deleteTemplate = createAsyncThunk<Template, ParamsTemplate, ThunkConfig<ParamsTemplate>>(
  'template/delete',
  async (params, thunkApi) => {
    const { extra, rejectWithValue, dispatch } = thunkApi;

    try {
      const response = await extra.api.delete<Template>(`/template/${params.templateId}`, {
        params,
      });

      if (response.status !== 200) {
        throw new Error();
      }

      showSuccessNotification({ message: 'Шаблон удален' });

      dispatch(fetchTemplates());

      return response.data;
    } catch (e) {
      showErrorNotification(e);

      return rejectWithValue(e.message);
    }
  },
);
