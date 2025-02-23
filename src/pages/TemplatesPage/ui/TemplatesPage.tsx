import { useEffect, MouseEvent, Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Route } from 'shared/configs/routes';
import { DeleteButtonIcon } from 'shared/ui/Button';
import { fetchTemplates, deleteTemplate, getTemplates, getTemplateslsIsLoading } from 'entities/Template';
import { MainContainer, LoadingContainer } from 'layouts/User';

import cls from './Templates.module.scss';

const HEADER = {
  title: 'Шаблоны',
  primaryButton: {
    text: 'Добавить шаблон',
    route: '0',
  },
};

export const TemplatesPage = () => {
  const dispatch = useAppDispatch();

  const templates = useSelector(getTemplates.selectAll);

  useEffect(() => {
    dispatch(fetchTemplates());
  }, [dispatch]);

  return (
    <MainContainer header={HEADER}>
      <div className={cls.items}>
        <LoadingContainer getElements={getTemplateslsIsLoading}>
          <>
            {templates.map(element => (
              <Fragment key={element.id}>
                <Link className={cls.item} to={`/${Route.Templates}/${element.id}`}>
                  <div className={cls.itemTitle}>{element.title}</div>
                  <DeleteButtonIcon
                    className={cls.delete}
                    onClick={(event: MouseEvent) => {
                      event.preventDefault();
                      dispatch(deleteTemplate({ templateId: element.id, fully: false }));
                    }}
                  />
                </Link>
                <hr className={cls.divider} />
              </Fragment>
            ))}
          </>
        </LoadingContainer>
      </div>
    </MainContainer>
  );
};
