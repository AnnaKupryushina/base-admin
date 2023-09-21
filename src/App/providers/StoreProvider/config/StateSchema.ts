import { UserSchema } from 'entities/User';
import { LoginScheme } from 'features/AuthByUsername';

export interface StateSchema {
    user: UserSchema;
    loginForm?: LoginScheme;
}
