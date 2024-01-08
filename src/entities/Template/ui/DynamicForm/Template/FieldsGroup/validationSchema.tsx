import * as Yup from 'yup';
import { useCallback } from 'react';

import { MAX_LENGTH_255, MIN_LENGTH_1, REQUIRED_BLOCK, REQUIRED_FIELD } from 'shared/const/validationErrors';
import { BlockPath } from 'shared/ui/Form';

const mapRules = (dynamicValues: object, rule: Yup.AnyObject) => Object.keys(dynamicValues)?.reduce((newMap, key) => ({ ...newMap, [key]: rule }), {});

const fieldsSchema = {
	[BlockPath.Label]: Yup.string().required(REQUIRED_FIELD).max(255, MAX_LENGTH_255),
	// [BlockPath.Options]: Yup.array().when({ //TODO uncomment after backend fix
	// 	is: (a: []) => !!a,
	// 	then: (schema) => schema.min(1, MIN_LENGTH_1).required(REQUIRED_FIELD),
	// }),
};

export const validationSchema = Yup.object({
	[BlockPath.Title]: Yup.string().required(REQUIRED_FIELD).max(255, MAX_LENGTH_255),
	[BlockPath.Order]: Yup.array().min(1, REQUIRED_BLOCK),
	[BlockPath.Fields]: Yup.lazy(dynamicValues => Yup.object(mapRules(dynamicValues ?? {}, Yup.object(fieldsSchema)))),
});

export const useYupValidationResolver = (validationSchema: Yup.AnyObjectSchema) => useCallback(
	async (data: FormData) => {
		try {
			const values = await validationSchema.validate(data, { abortEarly: false });

			return { values, errors: {} };
		} catch (customErrors) {

			const errors = customErrors.inner?.reduce(
				(allErrors: Record<string, string>, currentError: { path: string; type: string; message: string; }) => ({
					...allErrors,
					[currentError.path]: {
						type: currentError.type ?? 'validation',
						message: currentError.message,
					},
				}),
				{}
			);

			return { values: {}, errors };
		}
	},
	[validationSchema]
);
