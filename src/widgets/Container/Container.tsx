import { Outlet } from 'react-router-dom';
import cn from 'classnames';

import { useTheme } from 'App/providers/ThemeProvider/ui/ThemeProvider';

import { Header } from './Header/Header';
import { SideBar } from './SideBar/SideBar';

import cls from './Container.module.scss';

export const Container = () => {
	const { theme } = useTheme();

	return (
		<div className={cn(cls.baseAdmin, theme)}>
			<SideBar/>
			<div className={cls.contentPage}>
				<Header />
				<Outlet />
				{/* <Footer /> */}
			</div>
		</div>
	);
};
