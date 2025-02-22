import { MouseEventHandler, memo } from 'react';
import cn from 'classnames';

import { ButtonProps, ButtonSize, Button, ButtonShape, ButtonVariant } from 'shared/ui/Button';
import Trash from 'shared/assets/icons/delete.svg';

import cls from './IconButton.module.scss';

export interface DeleteButtonIconProps extends ButtonProps {
  onClick: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

export const DeleteButtonIcon = memo(({ onClick, className, ...restProps }: DeleteButtonIconProps) => {
  return (
    <Button
      {...restProps}
      className={cn(cls.iconButton, cls.delete, className)}
      onClick={onClick}
      aria-label="delete"
      size={ButtonSize.XS}
      shape={ButtonShape.Circle}
      variant={ButtonVariant.Outlined}>
      <Trash width={24} height={24} />
    </Button>
  );
});
