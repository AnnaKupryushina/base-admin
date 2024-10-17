// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// import { LoginScheme } from '../types/loginSchema';
// import { loginByUsername } from '../services/loginByUsername/loginByUsername';

// const initialState: LoginScheme = {
// 	isLoading: false,
// 	userName: '',
// 	password: '',
// };

// export const loginSlice = createSlice({
// 	name: 'login',
// 	initialState,
// 	reducers: {
// 		setUsername: (state, action: PayloadAction<string>) => {
// 			state.userName = action.payload;
// 		},
// 		setPassword: (state, action: PayloadAction<string>) => {
// 			state.password = action.payload;
// 		},
// 		resetError: (state) => {
// 			state.error = undefined;
// 		},
// 	},
// 	extraReducers: (builder) => {
// 		builder
// 			.addCase(loginByUsername.pending, (state) => {
// 				state.error = undefined;
// 				state.isLoading = true;
// 			})
// 			.addCase(loginByUsername.fulfilled, (state, action) => {
// 				state.isLoading = false;
// 				state.userName = action.payload.userName;
// 			})
// 			.addCase(loginByUsername.rejected, (state, action) => {
// 				state.isLoading = false;
// 				state.error = action.payload;
// 			});
// 	},
// });

// export const { actions: loginActions } = loginSlice;
// export const { reducer: loginReducer } = loginSlice;
export {};
