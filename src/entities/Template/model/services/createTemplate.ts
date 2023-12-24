import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { Template } from '../types/Template';
import { FormData } from '../types/FormData';
//import { getTemplate } from '../selectors/template';

export const createTemplate = createAsyncThunk<
Template,
FormData,
ThunkConfig<string>
>(
	'template/createTemplate',
	async (formData, thunkApi) => {
		const { extra, rejectWithValue, getState } = thunkApi;

		//const formData = getTemplate(getState());

		try {
			const response = await extra.api.post<Template>(
				'/template',
				formData,
			);

			if (!response.data) {
				throw new Error();
			}

			return response.data;
		} catch (e) {
			return rejectWithValue(e.message);
		}
	},
);
