import { Outlet } from 'react-router-dom';
import cn from 'classnames';

import { useTheme } from 'app/providers/ThemeProvider';

import { Header } from './Header/Header';
import { SideBar } from './SideBar/SideBar';
import { OutletWrapper } from './OutletWrapper/OutletWrapper';

import cls from './Container.module.scss';

export const Container = () => {
  const { theme } = useTheme();

  return (
    <div className={cn(cls.baseAdmin, theme)}>
      <div id="portal-target" className={cls.portalTarget} />
      <SideBar />
      <div className={cls.contentPage}>
        <Header />
        <OutletWrapper>
          <Outlet />
        </OutletWrapper>
        {/* <Footer /> */}
      </div>
    </div>
  );
};
