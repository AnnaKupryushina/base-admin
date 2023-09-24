import cn from 'classnames';

//import { Profile } from 'entities/Profile';
import { Content, ContentHeader } from 'shared/ui/Content';

import cls from './Profile.module.scss';

interface ProfilePageProps {
	className: string;
}

export const TemplatePage = ({ className }: ProfilePageProps) => {
	return (
		<div className={cn(cls.Profile, className)}>
			<ContentHeader 
				title='Профиль'
				buttonText='Редактировать'
			/>
			<Content>
				
			</Content>
		</div>
	);
};
