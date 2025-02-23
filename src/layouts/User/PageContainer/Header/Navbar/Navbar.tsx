import cn from 'classnames';

import { AuthButton } from 'features/Authorization/ui/AuthButton';

import cls from './Navbar.module.scss';

interface NavBarProps {
  className: string;
}

export const Navbar = ({ className }: NavBarProps) => {
  return (
    <div className={cn(cls.navbar, className)}>
      <AuthButton />
    </div>
  );
};
