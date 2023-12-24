import { PayloadAction, createEntityAdapter, createSlice } from '@reduxjs/toolkit';

import { TemplateSchema } from '../types/TemplateSchema';
import { Template } from '../types/Template';
import { fetchTemplate } from '../services/fetchTemplate';

const templateAdapter = createEntityAdapter<TemplateSchema>({
	//selectId: (comment) => comment.id,
});


const initialState: TemplateSchema = {
	isLoading: false,
	error: undefined,
	data: undefined,
};

export const templateSlice = createSlice({
	name: 'template',
	initialState,
	reducers: {
		setTemplate: (state, action: PayloadAction<Template>) => {
			state.data = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTemplate.pending, (state) => {
				state.error = undefined;
				state.isLoading = true;
			})
			.addCase(fetchTemplate.fulfilled, (
				state,
				action: PayloadAction<Template>,
			) => {
				state.isLoading = false;
				state.data = action.payload;
			})
			.addCase(fetchTemplate.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.payload;
			});
	},
});

export const { actions: templateActions } = templateSlice;
export const { reducer: templateReducer } = templateSlice;
