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
		//initAuthData: (state) => {
		//const user = localStorage.getItem(USER_LOCAL_STORAGE_KEY);

		// if (user) {
		// 	state.authData = JSON.parse(user);
		// }
		//},
		// logout: (state) => {
		// 	state.authData = undefined;
		// 	localStorage.removeItem(USER_LOCAL_STORAGE_KEY);
		// }
	},
});

export const { actions: templateActions } = templateSlice;
export const { reducer: templateReducer } = templateSlice;
