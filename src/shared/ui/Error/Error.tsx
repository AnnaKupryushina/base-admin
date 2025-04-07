import cn from 'classnames';

import cls from './Error.module.scss';

export const Error = ({ error, className }: { error?: string; className?: string }) => {
  return (
    typeof error === 'string' && (
      <div role="alert" className={cn(className, cls.error)}>
        {error}
      </div>
    )
  );
};
