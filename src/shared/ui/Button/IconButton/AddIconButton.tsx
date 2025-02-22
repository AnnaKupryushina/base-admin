import cn from 'classnames';

import { Button, ButtonProps, ButtonShape, ButtonSize, ButtonVariant } from 'shared/ui/Button';
import Add from 'shared/assets/icons/add.svg';

import cls from './IconButton.module.scss';

interface AddButtonIconProps extends ButtonProps {
  onClick: () => void;
  className?: string;
}

export const AddButtonIcon = ({ onClick, className, ...restProps }: AddButtonIconProps) => {
  return (
    <Button
      {...restProps}
      className={cn(cls.iconButton, cls.add, className)}
      onClick={onClick}
      aria-label="add"
      size={ButtonSize.XS}
      shape={ButtonShape.Circle}
      variant={ButtonVariant.Outlined}>
      <Add width={24} height={24} />
    </Button>
  );
};
