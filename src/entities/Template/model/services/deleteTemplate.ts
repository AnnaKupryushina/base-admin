import { createAsyncThunk } from '@reduxjs/toolkit';
import { ThunkConfig } from 'app/providers/StoreProvider';

import { showErrorNotification, showSuccessNotification } from 'shared/lib/helpers/notification/showNotification';

import { Template } from '../types/Template';
import { fetchTemplates } from './fetchTemplates';

export const deleteTemplate = createAsyncThunk<
Template,
string,
ThunkConfig<string>
>(
	'template/delete',
	async (templateId, thunkApi) => {
		const { extra, rejectWithValue, dispatch } = thunkApi;

		try {
			const response = await extra.api.delete<Template>(`/template/${templateId}?fully=true`);

			if (response.status !== 200) {
				throw new Error();
			}

			showSuccessNotification({ message: 'Шаблон удален' });

			dispatch(fetchTemplates());

			return response.data;
		} catch (e) {
			showErrorNotification(e);

			return rejectWithValue(e.message);
		}
	},
);
