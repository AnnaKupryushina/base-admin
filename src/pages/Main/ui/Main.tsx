import cn from 'classnames';

import cls from './Main.module.scss';
import { ContainerHeader } from 'shared/ui/ContainerHeader/ContainerHeader';

interface MainPageProps {
	className: string;
}

export const MainPage = ({ className }: MainPageProps) => {
	return (
		<div className={cn(cls.Main, className)}>
			<ContainerHeader 
				title='Задачи'
				buttonText='Добавить задачу'

			/>
		</div>
	);
};
