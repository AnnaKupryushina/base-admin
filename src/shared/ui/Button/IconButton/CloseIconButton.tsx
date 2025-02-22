import cn from 'classnames';

import { Button, ButtonProps, ButtonShape, ButtonSize, ButtonVariant } from 'shared/ui/Button';
import Close from 'shared/assets/icons/close.svg';

import cls from './IconButton.module.scss';

interface CloseButtonIconProps extends ButtonProps {
  onClick: () => void;
  className?: string;
}

export const CloseButtonIcon = ({ onClick, className, ...restProps }: CloseButtonIconProps) => {
  return (
    <Button
      {...restProps}
      className={cn(cls.iconButton, cls.close, className)}
      onClick={onClick}
      aria-label="close"
      size={ButtonSize.XS}
      shape={ButtonShape.Circle}
      variant={ButtonVariant.Outlined}>
      <Close width={24} height={24} />
    </Button>
  );
};
