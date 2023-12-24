
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useForm, UseFormProps, Resolver } from 'react-hook-form';

import { ContentHeader, Content, Container } from 'shared/ui/Content';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Template, FormData, validationSchema, useYupValidationResolver, createTemplate, fetchTemplate, getTemplate } from 'entities/Template';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	reValidateMode: UseFormProps['reValidateMode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'all',
	reValidateMode: 'onChange',
	shouldUnregister: true,
};

export const TemplatePage = () => {
	const { templateId } = useParams();

	const dispatch = useAppDispatch();

	const defaultValues = useSelector(getTemplate);

	//console.log(defaultValues);

	const methods = useForm<FormData>({
		...FORM_CONFIG,
		resolver: useYupValidationResolver(validationSchema) as unknown as Resolver<FormData, object>, //TODO fix this type
		defaultValues,
	});

	const { reset, handleSubmit } = methods;

	const onSubmit = async (data: FormData) => {
		//console.log(data);
		dispatch(createTemplate(data));
	};

	useEffect(() => {
		templateId && dispatch(fetchTemplate(templateId));
	}, [dispatch, templateId]);

	return (
		<Container>
			<ContentHeader
				title='Шаблон'
				primaryButton={{
					text: 'Сохранить и закрыть',
					onClick: handleSubmit(onSubmit),
				}}
			/>
			<Content>
				<Template methods={methods} />
			</Content>
		</Container>
	);
};
