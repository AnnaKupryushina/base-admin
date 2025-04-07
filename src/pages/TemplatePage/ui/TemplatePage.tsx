import { useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import cn from 'classnames';

import { Template, useTemplate, getTemplatelsIsLoading } from 'entities/Template';
import { arrayCompare } from 'shared/lib/helpers/array/arrayCompare';
import { Route } from 'entities/Route/ui/Route';
import { LoadingContainer, HeadlessContainer, ContentHeaderTheme } from 'layouts/User';
import { Button, ButtonVariant, ButtonVsLink } from 'shared/ui/Button';
import { useToggle } from 'shared/lib/hooks/useToggle';
import { EditableTextField } from 'features/EditableTextField/EditableTextField';
import GoBackWithAlert from 'features/goBack/goBackWithAlert';

import cls from '../../../layouts/User/Components/MainContainer/ContentHeader/ContentHeader.module.scss';
import { useTitle } from './useTitle';

import templateCls from './Template.module.scss';

const theme = ContentHeaderTheme.Default;

export const TemplatePage = () => {
  const templateId = +useParams().templateId;
  const { methods, saveInfo, initialValues } = useTemplate(templateId);
  const {
    formState: { isDirty, errors },
    watch,
  } = methods;

  const checkHasChanged = useCallback(() => {
    const formState = watch();
    const orderChanged = arrayCompare(formState.order, initialValues.order);

    return isDirty || orderChanged;
  }, [watch, isDirty, initialValues]);

  const primaryButton = useMemo(
    () => ({
      text: 'Сохранить',
      onClick: saveInfo,
    }),
    [saveInfo],
  );

  const { initialValuesWithTitle, title, setTitle } = useTitle(initialValues);

  const [showRoute, setShowRoute] = useToggle(false);

  return (
    <HeadlessContainer
      header={
        <div className={cn(cls.contentHeader, templateCls.contentHeader, cls[theme])}>
          <div className={cls.backElement}>
            <GoBackWithAlert
              checkHasChanged={checkHasChanged}
              alertMessage="У вас есть несохраненные изменения. Вы уверены, что хотите продолжить?"
            />
          </div>
          <EditableTextField
            key={initialValues.title}
            className={templateCls.title}
            value={title}
            onChange={setTitle}
            placeholder="Введите название шаблона"
            hasValidation
            error={errors?.title?.message}
          />
          <div className={cls.buttons}>
            <ButtonVsLink buttonInfo={primaryButton} variant={ButtonVariant.Contained} />
          </div>
        </div>
      }>
      <LoadingContainer getElements={getTemplatelsIsLoading}>
        <div className={templateCls.contentTemplate}>
          <Template methods={methods} initialValues={initialValuesWithTitle} />
          {!!templateId && (
            <Button variant={ButtonVariant.Outlined} onClick={setShowRoute}>
              Добавить маршрут
            </Button>
          )}
          {showRoute && <Route setToggle={setShowRoute} />}
        </div>
      </LoadingContainer>
    </HeadlessContainer>
  );
};
