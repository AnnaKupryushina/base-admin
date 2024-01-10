import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { UseFormProps, useForm, Resolver } from 'react-hook-form';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Route } from 'shared/configs/routes';

import { useYupValidationResolver, validationSchema } from './Template/FieldsGroup/validationSchema';
import { getTemplate } from '../../model/selectors';
import { fetchTemplate } from '../../model/services/fetchTemplate';
import { templateSlice } from '../../model/slice/templateSlice';
import { updateTemplate } from '../../model/services/updateTemplate';
import { createTemplate } from '../../model/services/createTemplate';
import { Template } from 'entities/Template/model/types/Template';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	reValidateMode: UseFormProps['reValidateMode'];
} = {
	mode: 'all',
	reValidateMode: 'onChange',
};

export const useTemplate = (
	templateId: string,
) => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();

	const initialValues = useSelector(getTemplate);

	const isUpdate = +templateId;

	const methods = useForm<Template>({
		...FORM_CONFIG,
		resolver: useYupValidationResolver(validationSchema) as unknown as Resolver<Template, object>, //TODO fix this type
		defaultValues: initialValues,
		values: initialValues,
	});

	useEffect(() => {
		isUpdate && dispatch(fetchTemplate(templateId));
	}, [dispatch, isUpdate, templateId]);

	useEffect(() => {
		return () => {
			dispatch(templateSlice.actions.reset());
		};
	}, [dispatch]);

	const saveInfo = useCallback(() => {
		const event = isUpdate ? updateTemplate : createTemplate;

		methods.handleSubmit(async (data: Template) => {
			const dataWithId = isUpdate ? { ...data, id: templateId } : data;

			dispatch(event(dataWithId));
			navigate(`/${Route.Templates}`);
		})();
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isUpdate, methods.handleSubmit, templateId, dispatch, navigate]);

	return {
		methods,
		saveInfo,
		initialValues,
	};
};
