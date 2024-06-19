import { createEntityAdapter, createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { fetchTemplates, fetchTemplatesTitle } from '../services/fetchTemplates';
import { TemplateTitle } from '../types/Template';
import { TemplatesTitleSchema } from '../types/TemplateSchema';

const initial: TemplatesTitleSchema = {
	data: [],
	isLoading: false,
	error: '',
	ids: [],
	entities: {},
};

const templatesAdapter = createEntityAdapter<TemplateTitle>({
	selectId: template => template.id,
});

const initialState = templatesAdapter.getInitialState<TemplatesTitleSchema>(initial);

export const getTemplates = templatesAdapter.getSelectors<StateSchema>(
	(state: StateSchema) => state.templatesPage || templatesAdapter.getInitialState()
);

export const getTemplatesSelect = createSelector(
	getTemplates.selectAll,
	(state) => state.map((template: TemplateTitle) => ({ value: template.id, label: template.title })),
);

const templatesSlice = createSlice({
	name: 'templates',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTemplatesTitle.pending, (state) => {
				state.error = '';
				state.isLoading = true;
			})
			.addCase(fetchTemplatesTitle.fulfilled, (
				state,
				action: PayloadAction<TemplateTitle[], string>, // Update the type of the 'action' parameter
			) => {
				state.isLoading = false;
				templatesAdapter.setAll(state, action.payload);
			})
			.addCase(fetchTemplatesTitle.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload ?? 'Error';
				templatesAdapter.setAll(state, []);
			});
	},
});

export const { reducer: templatesReducer } = templatesSlice;
