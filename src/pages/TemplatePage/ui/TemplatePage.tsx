import { useMemo } from 'react';
import { useParams } from 'react-router-dom';

import GoBackWithAlert from '../../../features/goBack/goBackWithAlert';
import { Template, useTemplate, getTemplatelsIsLoading } from 'entities/Template';
import { MainContainer, LoadingContainer } from 'layouts/User';

export const TemplatePage = () => {
	const { templateId } = useParams();
	const { methods, saveInfo, initialValues } = useTemplate(templateId);
	const { formState } = methods;

	const header = useMemo(() => ({
		title: 'Шаблон',
		primaryButton: {
			text: 'Сохранить и закрыть',
			onClick: () => saveInfo(),
		}
	}), [saveInfo]);

	return (
		<MainContainer header={header}>
			<GoBackWithAlert
				hasChanged={formState.isDirty}
				alertMessage="У вас есть несохраненные изменения. Вы уверены, что хотите продолжить?"
			/>
			<LoadingContainer getElements={getTemplatelsIsLoading}>
				<Template
					methods={methods}
					initialValues={initialValues}
				/>
			</LoadingContainer>
		</MainContainer>
	);
};
