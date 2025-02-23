import { createEntityAdapter, createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TemplatesTitleSchema } from '../types/TemplateSchema';
import { TemplateTitle } from '../types/Template';
import { fetchTemplatesTitles } from '../services/fetchTemplateTitles';
import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

const templatesAdapter = createEntityAdapter<TemplateTitle>({
  selectId: template => template.id,
});

const initialState: TemplatesTitleSchema = {
  allTemplates: templatesAdapter.getInitialState(),
  activeTemplates: templatesAdapter.getInitialState(),
  isLoading: false,
  error: undefined,
};

export const getAllTemplates = templatesAdapter.getSelectors<StateSchema>(state => state.templateTitle.allTemplates);

export const getActiveTemplates = templatesAdapter.getSelectors<StateSchema>(
  state => state.templateTitle.activeTemplates,
);

export const selectAllTemplates = createSelector(getAllTemplates.selectAll, (templates: TemplateTitle[]) =>
  templates.map(template => ({
    value: template.id,
    label: template.title,
    active: template.active,
  })),
);

export const selectActiveTemplates = createSelector(getActiveTemplates.selectAll, (templates: TemplateTitle[]) =>
  templates.map(template => ({
    value: template.id,
    label: template.title,
    active: template.active,
  })),
);

export const templateTitleSlice = createSlice({
  name: 'templateTitle',
  initialState,
  reducers: {
    reset(state) {
      templatesAdapter.removeAll(state.allTemplates);
      templatesAdapter.removeAll(state.activeTemplates);
      state.isLoading = false;
      state.error = undefined;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTemplatesTitles.pending, state => {
        state.isLoading = true;
        state.error = undefined;
      })
      .addCase(fetchTemplatesTitles.fulfilled, (state, action) => {
        const { active } = action.meta.arg;
        if (active === undefined) {
          templatesAdapter.setAll(state.allTemplates, action.payload);
        } else {
          templatesAdapter.setAll(state.activeTemplates, action.payload);
        }
        state.isLoading = false;
      })
      .addCase(fetchTemplatesTitles.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { actions: templateTitleActions } = templateTitleSlice;
export const { reducer: templateTitleReducer } = templateTitleSlice;
