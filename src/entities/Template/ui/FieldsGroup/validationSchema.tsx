import * as Yup from 'yup';

import { MAX_LENGTH_150, MIN_LENGTH_1, REQUIRED_FIELD } from 'shared/const/validationErrors';
import { BlockPath } from 'shared/ui/Form';

const mapRules = (map: [], rule: Yup.AnyObject) => Object.keys(map)?.reduce((newMap, key) => ({...newMap, [key]: rule}), {});

export const validationSchema = Yup.object({
	title: Yup.string().required(REQUIRED_FIELD).max(150, MAX_LENGTH_150),
	fields: Yup.lazy(map => Yup.object(
		mapRules(map, Yup.object({
			[BlockPath.Label]: Yup.string().required(REQUIRED_FIELD).max(150, MAX_LENGTH_150),
			[BlockPath.Options]: Yup.array().min(1, MIN_LENGTH_1).required(REQUIRED_FIELD),
		}))
	)),
});

export type ValidationSchemaType = Yup.ObjectSchema<{
    title: string;
}, Yup.AnyObject, {
    title: undefined;
	fields: Yup.ObjectSchema<Record<string, object>>;
}, ''>
