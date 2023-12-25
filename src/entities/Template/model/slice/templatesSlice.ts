import { createEntityAdapter, createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { fetchTemplates } from '../services/fetchTemplates';
import { Template } from '../types/Template';
import { TemplatesSchema } from '../types/TemplateSchema';

const templatesAdapter = createEntityAdapter<Template>({
	selectId: template => template.id,
});

export const getTemplates = templatesAdapter.getSelectors<StateSchema>(
	(state: StateSchema) => state.templatesPage.templates || templatesAdapter.getInitialState()
);

export const getTemplatesSelect = createSelector(getTemplates.selectAll, (state) => state.map((template: Template) => ({ value: +template.id, label: template.title })));

const templatesSlice = createSlice({
	name: 'templatesSlice',
	initialState: templatesAdapter.getInitialState<TemplatesSchema>({
		isLoading: false,
		error: undefined,
		ids: [],
		entities: {},
	}),
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTemplates.pending, (state) => {
				state.error = undefined;
				state.isLoading = true;
			})
			.addCase(fetchTemplates.fulfilled, (
				state,
				action: PayloadAction<Template[]>,
			) => {
				state.isLoading = false;
				templatesAdapter.setAll(state, action.payload);
			})
			.addCase(fetchTemplates.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload;
				//templatesAdapter.setAll(state, []);
			});
	},
});

export const { reducer: templatesReducer } = templatesSlice;
