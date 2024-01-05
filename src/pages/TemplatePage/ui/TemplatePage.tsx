import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useForm, UseFormProps, Resolver } from 'react-hook-form';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Template, FormData, validationSchema, useYupValidationResolver, createTemplate, fetchTemplate, getTemplate } from 'entities/Template';
import { MainContainer } from 'layouts/User';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	reValidateMode: UseFormProps['reValidateMode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'all',
	reValidateMode: 'onChange',
	shouldUnregister: true,
};

const getHeader = (getHeader: () => void) => ({
	title: 'Шаблон',
	primaryButton: {
		text: 'Сохранить и закрыть',
		onClick: () => getHeader(),
	}
});

export const TemplatePage = () => {
	const { templateId } = useParams();

	const dispatch = useAppDispatch();

	const defaultValues = useSelector(getTemplate);

	const methods = useForm<FormData>({
		...FORM_CONFIG,
		resolver: useYupValidationResolver(validationSchema) as unknown as Resolver<FormData, object>, //TODO fix this type
		defaultValues,
	});

	const { reset, handleSubmit } = methods;

	useEffect(() => {
		+templateId && dispatch(fetchTemplate(templateId));
	}, [dispatch, templateId]);

	const header = useMemo(() => {
		return getHeader(handleSubmit(async (data: FormData) => {
			dispatch(createTemplate(data));
		}));
	}, [dispatch, handleSubmit]);

	return (
		<MainContainer header={header}>
			<Template methods={methods} />
		</MainContainer>
	);
};
