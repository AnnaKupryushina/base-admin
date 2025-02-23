import cn from 'classnames';

import EditIcon from 'shared/assets/icons/edit.svg';
import { ButtonProps, ButtonSize, Button, ButtonShape, ButtonVariant } from 'shared/ui/Button';

import cls from './IconButton.module.scss';

export interface EditButtonIconProps extends Omit<ButtonProps, 'name'> {
  onClick?: () => void;
  className?: string;
}

export const EditButtonIcon = ({ onClick, className, ...restProps }: EditButtonIconProps) => {
  return (
    <Button
      {...restProps}
      className={cn(cls.iconButton, cls.edit, className)}
      onClick={onClick}
      aria-label="edit"
      size={ButtonSize.XS}
      shape={ButtonShape.Circle}
      variant={ButtonVariant.Outlined}>
      <EditIcon width={24} height={24} />
    </Button>
  );
};
