import { TemplateSchema } from 'entities/Template';
import { UserSchema } from 'entities/User';
import { LoginScheme } from 'features/AuthByUsername';

export interface StateSchema {
    user: UserSchema;
    loginForm?: LoginScheme;
    template?: TemplateSchema;
}
