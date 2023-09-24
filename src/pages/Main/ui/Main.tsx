import cn from 'classnames';

import cls from './Main.module.scss';
import { ContentHeader } from 'shared/ui/Content/ContentHeader/ContentHeader';
import { Content } from 'shared/ui/Content/Content/Content';

interface MainPageProps {
	className: string;
}

export const MainPage = ({ className }: MainPageProps) => {
	return (
		<div className={cn(cls.Main, className)}>
			<ContentHeader 
				title='Задачи'
				buttonText='Добавить задачу'

			/>
			<Content />
		</div>
	);
};
