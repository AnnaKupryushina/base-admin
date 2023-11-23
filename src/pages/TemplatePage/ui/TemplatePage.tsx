import { useForm, UseFormProps } from 'react-hook-form';
//import { yupResolver } from '@hookform/resolvers/yup';

import { ContentHeader, Content, Container } from 'shared/ui/Content';
import { Route } from 'shared/configs/routes';
import { Template, FormData } from 'entities/Template';

//import { validationSchema } from './FieldsGroup/validationSchema';

export const FORM_CONFIG: {
	mode: UseFormProps['mode'];
	shouldUnregister: UseFormProps['shouldUnregister'];
} = {
	mode: 'onBlur',
	shouldUnregister: true,
};

const SECONDARY_BUTTON = {
	text: 'Компоненты',
	route: `/${Route.Templates}/${Route.TemplateComponents}`,
};

interface TemplatePageProps {
	className: string;
}

export const TemplatePage = ({ className }: TemplatePageProps) => {
	const onSubmit = (data: FormData) => {
		console.log(data);
		//navigate(`/${Route.Templates}`);
	};

	const methods = useForm<FormData>({
		...FORM_CONFIG,
		//resolver: yupResolver(validationSchema),
	});

	const { reset, handleSubmit } = methods;

	return (
		<Container>
			<ContentHeader
				title='Шаблон'
				secondaryButton={SECONDARY_BUTTON}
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
