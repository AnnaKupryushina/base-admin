import * as Yup from 'yup';
import { useCallback } from 'react';

import { MAX_LENGTH_255, MIN_LENGTH_1, REQUIRED_BLOCK, REQUIRED_FIELD } from 'shared/const/validationErrors';
import { BlockPath } from 'shared/ui/Form';

const mapRules = (map: [], rule: Yup.AnyObject) => Object.keys(map)?.reduce((newMap, key) => ({ ...newMap, [key]: rule }), {});

export const validationSchema = Yup.object({
	[BlockPath.Title]: Yup.string().required(REQUIRED_FIELD).max(255, MAX_LENGTH_255),
	[BlockPath.Order]: Yup.array().min(1, REQUIRED_BLOCK),
	[BlockPath.Fields]: Yup.lazy(obj => Yup.object().shape(
		mapRules(obj ?? {}, Yup.object().shape({
			[BlockPath.Label]: Yup.string().required(REQUIRED_FIELD).max(255, MAX_LENGTH_255),
			[BlockPath.Options]: Yup.array().when({
				is: (a: []) => !!a,
				then: (schema) => schema.min(1, MIN_LENGTH_1).required(REQUIRED_FIELD),
			}),
		}))
	)),
});

export const useYupValidationResolver = (validationSchema: Yup.AnyObjectSchema) => useCallback(
	async (data: FormData) => {
		try {
			const values = await validationSchema.validate(data, { abortEarly: false });

			return {
				values,
				errors: {},
			};
		} catch (errors) {
			const errorss = errors.inner?.reduce(
				(allErrors: Record<string, string>, currentError: { path: string; type: string; message: string; }) => ({
					...allErrors,
					[currentError.path]: {
						type: currentError.type ?? 'validation',
						message: currentError.message,
					},
				}),
				{}
			);

			console.log(2, errorss);

			return {
				values: {},
				errors: errorss,
			};
		}
	},
	[validationSchema]
);
