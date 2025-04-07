import cn from 'classnames';

import cls from './NotFound.module.scss';

interface NotFoundPageProps {
  className?: string;
}

export const NotFound = ({ className }: NotFoundPageProps) => {
  return (
    <div className={cn(cls.notFound, className)}>
      <div className={cls.text}>Страница не найдена</div>
    </div>
  );
};
