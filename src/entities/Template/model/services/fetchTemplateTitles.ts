import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { PageAble } from 'shared/models/Pageable';
import { showErrorNotification } from 'shared/lib/helpers/notification';

import { Template, TemplateTitle } from '../types/Template';
import { TemplateType } from '../types/Type';

export interface Templates extends PageAble {
  // TODO
  content: Template[];
}

export const fetchTemplatesTitles = createAsyncThunk<TemplateTitle[], { active?: boolean }, ThunkConfig<string>>(
  'template/fetchTemplatesTitles',
  async (params, thunkApi) => {
    const { extra, rejectWithValue } = thunkApi;

    try {
      const response = await extra.api.get<TemplateTitle[]>('/template/titles', { params: params || {} }); // TODO add type
      console.log('fetchTemplateTitles', response);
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
