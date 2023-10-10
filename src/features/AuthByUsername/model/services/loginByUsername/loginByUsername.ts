import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import { USER_LOCAL_STORAGE_KEY } from 'shared/const/localstorage';
import { User, userActions } from 'entities/User';

interface LoginByUsernameProps {
    userName: string;
    password: string;
}

export const loginByUsername = createAsyncThunk<User, LoginByUsernameProps, { rejectValue: string }>(
	'login/loginByUsername',
	async (authData, thunkAPI) => {
		try {
			const responce = await axios.post('/login', authData);

			if (!responce.data) {
				throw new Error();
			}

			localStorage.setItem(USER_LOCAL_STORAGE_KEY, JSON.stringify(responce.data));
			thunkAPI.dispatch(userActions.setAuthData(responce.data));

			return responce.data;
		} catch (e) {
			console.log(e);
			return thunkAPI.rejectWithValue(e.message ?? 'error');
		}
	}
);
