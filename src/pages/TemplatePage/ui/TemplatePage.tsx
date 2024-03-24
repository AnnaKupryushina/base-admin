import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import cn from 'classnames';

import { Template, useTemplate, getTemplatelsIsLoading } from 'entities/Template';
import { LoadingContainer, HeadlessContainer, ContentHeaderTheme } from 'layouts/User';
import { ButtonVariant, ButtonVsLink } from 'shared/ui/Button';
import { EditableTextField } from 'features/EditableTextField/EditableTextField';
import GoBackWithAlert from 'features/goBack/goBackWithAlert';

import cls from '../../../layouts/User/Components/MainContainer/ContentHeader/ContentHeader.module.scss';
import templateCls from './Template.module.scss';

const theme =  ContentHeaderTheme.Default;

export const TemplatePage = () => {
	const { templateId } = useParams();
	const { methods, saveInfo, initialValues } = useTemplate(templateId);
	const { formState } = methods;

	const primaryButton = useMemo(() => ({
		text: 'Сохранить и закрыть',
		onClick: saveInfo,
	}), [saveInfo]);

	const [title, setTitle] = useState('');

	useEffect(() => {
		initialValues.title && setTitle(initialValues.title);
	}, [initialValues.title]);

	const initialValuesWithTitle = useMemo(() => ({ ...initialValues, title }), [initialValues, title]);

	return (
		<HeadlessContainer
			header={
				<div className={cn(cls.contentHeader, templateCls.contentHeader, cls[theme])}>
					<div className={cls.backElement}>
						<GoBackWithAlert
							hasChanged={formState.isDirty}
							alertMessage="У вас есть несохраненные изменения. Вы уверены, что хотите продолжить?"
						/>
					</div>
					<EditableTextField
						className={templateCls.title}
						value={initialValuesWithTitle.title}
						setValue={setTitle}
					/>
					<div className={cls.buttons}>
						<ButtonVsLink
							buttonInfo={primaryButton}
							variant={ButtonVariant.Contained}
						/>
					</div>
				</div>
			}
		>
			<LoadingContainer getElements={getTemplatelsIsLoading}>
				<Template
					methods={methods}
					initialValues={initialValuesWithTitle}
				/>
			</LoadingContainer>
		</HeadlessContainer>
	);
};
