import { createEntityAdapter, createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { fetchTemplates } from '../services/fetchTemplates';
import { TemplatesSchema } from '../types/TemplateSchema';
import { Template } from '../types/Template';
import { Templates } from '../services/fetchTemplateTitles';

const initial: TemplatesSchema = {
  data: [],
  isLoading: false,
  error: undefined,
  ids: [],
  entities: {},
};

const templatesAdapter = createEntityAdapter<Template>({
  selectId: template => template.id,
});

const initialState = templatesAdapter.getInitialState<TemplatesSchema>(initial);

export const getTemplates = templatesAdapter.getSelectors<StateSchema>(
  (state: StateSchema) => state.templatesPage || templatesAdapter.getInitialState(),
);

const templatesSlice = createSlice({
  name: 'templates',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTemplates.pending, state => {
        state.error = '';
        state.isLoading = true;
      })
      .addCase(
        fetchTemplates.fulfilled,
        (
          state,
          action: PayloadAction<Templates, string>, // Update the type of the 'action' parameter
        ) => {
          state.isLoading = false;
          templatesAdapter.setAll(state, action.payload.content);
        },
      )
      .addCase(fetchTemplates.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Error';
        templatesAdapter.setAll(state, []);
      });
  },
});

export const { reducer: templatesReducer } = templatesSlice;
