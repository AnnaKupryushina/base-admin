import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { TemplateSchema } from '../types/TemplateSchema';
import { Template } from '../types/Template';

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
});

export const { actions: templateActions } = templateSlice;
export const { reducer: templateReducer } = templateSlice;
