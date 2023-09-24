import cn from 'classnames';

import cls from './Main.module.scss';

interface MainPageProps {
	className: string;
}

export const MainPage = ({ className }: MainPageProps) => {
	return (
		<div className={cn(cls.Main, className)}>
			Main
		</div>
	);
};
