import { useMemo, useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';

import GoBackWithAlert from 'features/goBack/goBackWithAlert';
import { Template, useTemplate, getTemplatelsIsLoading } from 'entities/Template';
import { MainContainer, LoadingContainer } from 'layouts/User';

export const TemplatePage = () => {
	const { templateId } = useParams();
	const { methods, saveInfo, initialValues } = useTemplate(templateId);
	const [hasChanged, setHasChanged] = useState(false);
	const [addedField, setAddedField] = useState(false);

	useEffect(() => {
		const isFormDirty = methods.formState.isDirty;
		setHasChanged(isFormDirty || addedField);
	}, [methods.formState, addedField]);

	const handleAddElement = useCallback(() => {
		setAddedField(true);
	}, []);

	const header = useMemo(() => ({
		title: 'Шаблон',
		primaryButton: {
			text: 'Сохранить и закрыть',
			onClick: saveInfo,
		},
		backElement: (
			<GoBackWithAlert
				hasChanged={hasChanged}
				alertMessage="У вас есть несохраненные изменения. Вы уверены, что хотите продолжить?"
			/>
		),
	}), [saveInfo, hasChanged]);

	return (
		<MainContainer header={header}>
			<LoadingContainer getElements={getTemplatelsIsLoading}>
				<Template
					methods={methods}
					initialValues={initialValues}
					onAddElement={handleAddElement}
				/>
			</LoadingContainer>
		</MainContainer>
	);
};
