import { createSlice } from '@reduxjs/toolkit';

import { TemplateSchema } from '../types/TemplateSchema';
//import { loginByUsername } from '../services/loginByUsername/loginByUsername';

const initialState: TemplateSchema = {
	isLoading: false,
	error: undefined,
	data: undefined,
};

export const templateSlice = createSlice({
	name: 'template',
	initialState,
	reducers: { },
});

export const { actions: templateActions } = templateSlice;
export const { reducer: templateReducer } = templateSlice;
