import { useForm, UseFormProps, Resolver } from 'react-hook-form';
//import { yupResolver } from '@hookform/resolvers/yup';

import { ContentHeader, Content, Container } from 'shared/ui/Content';
import { Template, FormData } from 'entities/Template';
import { validationSchema, useYupValidationResolver } from 'entities/Template/ui/FieldsGroup/validationSchema';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	reValidateMode: UseFormProps['reValidateMode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'all',
	reValidateMode: 'onChange',
	shouldUnregister: true,
};

interface TemplatePageProps {
	className: string;
}

export const TemplatePage = ({ className }: TemplatePageProps) => {
	const methods = useForm<FormData>({
		...FORM_CONFIG,
		resolver: useYupValidationResolver(validationSchema) as unknown as Resolver<FormData, object>,
	});

	const { reset, handleSubmit } = methods;

	const onSubmit = async (data: FormData) => {
		console.log('data', data);
		//navigate(`/${Route.Templates}`);
	};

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
