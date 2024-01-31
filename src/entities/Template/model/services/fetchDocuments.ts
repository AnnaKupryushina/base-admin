import { createAsyncThunk } from '@reduxjs/toolkit';

import { ThunkConfig } from 'app/providers/StoreProvider';
import { PageAble } from 'shared/models/Pageable';
import { showErrorNotification } from 'shared/lib/helpers/notification';

import { Document } from '../types/Document';

export interface Documents extends PageAble { //TODO
	content: Document[];
}

export const fetchDocuments = createAsyncThunk<
Documents,
string | void,
ThunkConfig<string>
>(
	'document/fetchDocuments',
	async (templateId, thunkApi) => {
		const { extra, rejectWithValue } = thunkApi;

		try {
			const response = await extra.api.get<Documents>(`/request?templateId=${templateId}`);

			if (!response.data) {
				throw new Error();
			}

			return response.data;
		} catch (e) {
			showErrorNotification(e);

			return rejectWithValue(e.message);
		}
	},
);
