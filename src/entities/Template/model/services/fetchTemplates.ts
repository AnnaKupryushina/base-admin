import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { PageAble } from 'shared/models/Pageable';
import { showErrorNotification } from 'shared/lib/helpers/notification';

import { Template, TemplateTitle } from '../types/Template';
import { TemplateType } from '../types/Type';

export interface Templates extends PageAble {
  //TODO
  content: Template[];
}

export const fetchTemplatesTitle = createAsyncThunk<TemplateTitle[], TemplateType | void, ThunkConfig<string>>(
  'template/fetchTemplatesTitles',
  async (type, thunkApi) => {
    const { extra, rejectWithValue } = thunkApi;

    try {
      const response = await extra.api.get<TemplateTitle[]>('/template/titles', { params: { active: true } }); //TODO add type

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

export const fetchTemplates = createAsyncThunk<Templates, TemplateType | void, ThunkConfig<string>>(
  'template/fetchTemplates',
  async (type, thunkApi) => {
    const { extra, rejectWithValue } = thunkApi;

    try {
      const response = await extra.api.get<Templates>('/template', { params: { active: true } }); //TODO add type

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
