import cn from 'classnames';

import { ContentHeader, Content } from 'shared/ui/Content';

import cls from './Main.module.scss';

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
			<Content>
				
			</Content>
		</div>
	);
};
