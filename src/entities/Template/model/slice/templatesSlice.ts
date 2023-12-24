import { createEntityAdapter, createSlice, PayloadAction } from '@reduxjs/toolkit';

//import { TemplateSchema, TemplateType } from 'entities/Template';
//import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

import { fetchTemplates } from '../services/fetchTemplates';
//import { Template } from '../types/Template';
import { TemplatesSchema } from '../types/TemplateSchema';

// const templatesAdapter = createEntityAdapter<TemplateSchema>({
// 	//selectId: (comment) => comment.id,
// });

// export const getArticleComments = templatesAdapter.getSelectors<StateSchema>(
// 	(state) => state.templatesPage.templates || templatesAdapter.getInitialState(),
// );

const initialState: TemplatesSchema = {
	isLoading: false,
	error: undefined,
	data: [],
};

const templatesSlice = createSlice({
	name: 'templatesSlice',
	// initialState: templatesAdapter.getInitialState<TemplatesSchema>({
	// 	isLoading: false,
	// 	error: undefined,
	// 	//ids: [],
	// 	data: [],
	// }),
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
				//action: PayloadAction<TemplateType[]>,
			) => {
				state.isLoading = false;
				//templatesAdapter.setAll(state, action.payload);
			})
			.addCase(fetchTemplates.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload;
			});
	},
});

export const { reducer: templatesReducer } = templatesSlice;
