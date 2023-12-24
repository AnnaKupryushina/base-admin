import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { Template } from '../types/Template';

export const fetchTemplate = createAsyncThunk<
Template,
string,
ThunkConfig<string>
>(
	'template/fetchTemplateData', //change
	async (templateId, thunkApi) => {
		const { extra, rejectWithValue } = thunkApi;

		try {
			const response = await extra.api.get<Template>(`/template/${templateId}`);

			if (!response.data) {
				throw new Error();
			}

			return response.data;
		} catch (e) {
			console.log(e.message);
			return rejectWithValue(e.message);
		}
	},
);
