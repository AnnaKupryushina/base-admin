import { StateSchema } from 'App/providers/StoreProvider/config/StateSchema';

export const getLoginState = (state: StateSchema) => state?.loginForm;
