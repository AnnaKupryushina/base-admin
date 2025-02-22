import { PayloadAction, createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit';

import { TemplatesTitleSchema } from '../types/TemplateSchema';
import { TemplateTitle } from '../types/Template';
import { fetchTemplatesTitle } from '../services/fetchTemplates';
import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

const initial: TemplatesTitleSchema = {
  data: [],
  isLoading: false,
  error: undefined,
  ids: [],
  entities: {},
};

const templatesAdapter = createEntityAdapter<TemplateTitle>({
  selectId: template => template.id,
});

const initialState = templatesAdapter.getInitialState<TemplatesTitleSchema>(initial);

export const getTemplates = templatesAdapter.getSelectors<StateSchema>(
  (state: StateSchema) => state.templatesPage || templatesAdapter.getInitialState(),
);

export const getTemplatesSelect = createSelector(getTemplates.selectAll, state =>
  state.map((template: TemplateTitle) => ({ value: template.id, label: template.title })),
);

export const templateTitleSlice = createSlice({
  name: 'templateTitle',
  initialState,
  reducers: {
    reset(state) {
      state.data = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTemplatesTitle.pending, state => {
        state.error = undefined;
        state.isLoading = true;
      })
      .addCase(fetchTemplatesTitle.fulfilled, (state, action: PayloadAction<TemplateTitle[]>) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(fetchTemplatesTitle.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { actions: templateTitleActions } = templateTitleSlice;
export const { reducer: templateTitleReducer } = templateTitleSlice;
