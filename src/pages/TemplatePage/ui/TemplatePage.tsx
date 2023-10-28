import { useNavigate } from 'react-router-dom';
import { useForm, UseFormProps } from 'react-hook-form';
//import { yupResolver } from '@hookform/resolvers/yup';

import { ContentHeader, Content, Container } from 'shared/ui/Content';
import { Route } from 'shared/configs/routes';
import { Template } from 'entities/Template';

//import { validationSchema } from './FieldsGroup/validationSchema';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'onBlur',
	shouldUnregister: true,
};

interface TemplatePageProps {
	className: string;
}

export const TemplatePage = ({ className }: TemplatePageProps) => {
	const navigate = useNavigate();

	const onSubmit = (data: object) => {
		console.log(data);
		navigate(`/${Route.Templates}`);
	};

	const methods = useForm({
		...FORM_CONFIG,
		//resolver: yupResolver(validationSchema),
	});

	const { reset, handleSubmit } = methods;

	return (
		<Container>
			<ContentHeader
				title='Шаблон'
				buttonText='Сохранить шаблон'
				onClick={handleSubmit(onSubmit)}
			/>
			<Content>
				<Template methods={methods} />
			</Content>
		</Container>
	);
};
