import { useMemo } from 'react';
import { useParams } from 'react-router-dom';

import { Template, useTemplate, getTemplatelsIsLoading } from 'entities/Template';
import { MainContainer, LoadingContainer } from 'layouts/User';

export const TemplatePage = () => {
	const { templateId } = useParams();

	const { methods, saveInfo, initialValues } = useTemplate(templateId);

	const header = useMemo(() => ({
		title: 'Шаблон',
		primaryButton: {
			text: 'Сохранить и закрыть',
			onClick: () => saveInfo(),
		}
	}), [saveInfo]);

	return (
		<MainContainer header={header}>
			<LoadingContainer getElements={getTemplatelsIsLoading}>
				<Template
					methods={methods}
					initialValues={initialValues}
				/>
			</LoadingContainer>
		</MainContainer>
	);
};
