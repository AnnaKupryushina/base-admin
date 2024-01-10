import { createEntityAdapter, createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { fetchTemplates, Templates } from '../services/fetchTemplates';
import { Template } from '../types/Template';
import { TemplatesSchema } from '../types/TemplateSchema';

const initial: TemplatesSchema = {
	isLoading: false,
	error: undefined,
	ids: [],
	entities: {},
	pageable: {
		pageable: {
			pageNumber: 0,
			pageSize: 0,
			sort: {
				empty: false,
				unsorted: false,
				sorted: false
			},
			offset: 0,
			paged: false,
			unpaged: false
		},
		totalPages: 0,
		totalElements: 0,
		last: false,
		size: 0,
		number: 0,
		sort: {
			empty: false,
			unsorted: false,
			sorted: false
		},
		numberOfElements: 0,
		first: false,
		empty: false
	}
};

const templatesAdapter = createEntityAdapter<Template>({
	selectId: template => template.id,
});

const initialState = templatesAdapter.getInitialState<TemplatesSchema>(initial);

export const getTemplates = templatesAdapter.getSelectors<StateSchema>(
	(state: StateSchema) => state.templatesPage || templatesAdapter.getInitialState()
);

export const getTemplatesSelect = createSelector(
	getTemplates.selectAll,
	(state) => state.map((template: Template) => ({ value: template.id, label: template.title })),
);

const templatesSlice = createSlice({
	name: 'templates',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTemplates.pending, (state) => {
				state.error = undefined;
				state.isLoading = true;
			})
			.addCase(fetchTemplates.fulfilled, (
				state,
				action: PayloadAction<Templates>,
			) => {
				state.isLoading = false;
				state.pageable = action.payload;
				templatesAdapter.setAll(state, action.payload.content);
			})
			.addCase(fetchTemplates.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload;
				templatesAdapter.setAll(state, []);
			});
	},
});

export const { reducer: templatesReducer } = templatesSlice;
