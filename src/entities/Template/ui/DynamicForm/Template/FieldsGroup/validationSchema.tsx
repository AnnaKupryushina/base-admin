import * as Yup from 'yup';
import { useCallback } from 'react';

import {
  MAX_LENGTH_255,
  MIN_LENGTH_1,
  NOT_NUMBER,
  REQUIRED_BLOCK,
  REQUIRED_FIELD,
} from 'shared/const/validationErrors';
import { BlockPath } from 'shared/ui/Form';

import { Block, BlockType } from '../../../../model/types/Template';

const mapRules = (dynamicValues: object, rule: Yup.AnyObject) =>
  Object.keys(dynamicValues)?.reduce((newMap, key) => ({ ...newMap, [key]: rule }), {});

export const getLazy = (schema: Record<string, Yup.AnySchema>) =>
  Yup.lazy(dynamicValues => Yup.object(mapRules(dynamicValues ?? {}, Yup.object(schema))));

export const getDocumentSchema = (fields: Record<string, Block>) => {
  return Object.entries(fields).reduce((accumulator, [key, value]) => {
    let errors =
      value.type === BlockType.Number
        ? Yup.number().typeError(NOT_NUMBER)
        : Yup.string().trim().max(255, MAX_LENGTH_255);

    if (value.required) {
      errors = errors.required(REQUIRED_FIELD);
    }

    return errors ? { ...accumulator, [key]: errors } : accumulator;
  }, {});
};

const fieldsSchema = {
  [BlockPath.Label]: Yup.string().trim().required(REQUIRED_FIELD).max(255, MAX_LENGTH_255),
  [BlockPath.Options]: Yup.array().when({
    is: (a: []) => !!a,
    then: schema => schema.min(1, MIN_LENGTH_1).required(REQUIRED_FIELD),
  }),
};

export const templateSchema = {
  [BlockPath.Title]: Yup.string().trim().required(REQUIRED_FIELD).max(255, MAX_LENGTH_255),
  [BlockPath.Order]: Yup.array().min(1, REQUIRED_BLOCK),
  [BlockPath.Fields]: getLazy(fieldsSchema),
};

export const useYupValidationResolver = (validationSchema: Yup.AnyObjectSchema) =>
  useCallback(
    async (data: FormData) => {
      try {
        const values = await validationSchema.validate(data, { abortEarly: false });

        return { values, errors: {} };
      } catch (customErrors) {
        const errors = customErrors.inner?.reduce(
          (allErrors: Record<string, string>, currentError: { path: string; type: string; message: string }) => ({
            ...allErrors,
            [currentError.path]: {
              type: currentError.type ?? 'validation',
              message: currentError.message,
            },
          }),
          {},
        );

        return { values: {}, errors };
      }
    },
    [validationSchema],
  );
