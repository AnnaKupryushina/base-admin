import { useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';

import GoBackWithAlert from 'features/goBack/goBackWithAlert';
import { Template, useTemplate, getTemplatelsIsLoading } from 'entities/Template';
import { MainContainer, LoadingContainer } from 'layouts/User';
import { arrayCompare } from 'shared/lib/helpers/array/arrayCompare';

export const TemplatePage = () => {
	const { templateId } = useParams();
	const { methods, saveInfo, initialValues } = useTemplate(templateId);
	const { formState: { isDirty }, watch } = methods;

	const checkHasChanged = useCallback(() => {
		const formState = watch();
		const orderChanged = arrayCompare(formState.order, initialValues.order);
		return isDirty || orderChanged;
	}, [watch, isDirty, initialValues]);


	const header = useMemo(() => ({
		title: 'Шаблон',
		primaryButton: {
			text: 'Сохранить и закрыть',
			onClick: saveInfo,
		},
		backElement: (
			<GoBackWithAlert
				checkHasChanged={checkHasChanged} 
				alertMessage="У вас есть несохраненные изменения. Вы уверены, что хотите продолжить?"
			/>
		),
	}), [saveInfo, checkHasChanged]);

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
