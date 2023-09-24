import cn from 'classnames';

//import { Profile } from 'entities/Profile';

import cls from './Profile.module.scss';
import { ContentHeader } from 'shared/ui/Content/ContentHeader/ContentHeader';

// const Profile = {
// 	id: '1',
// 	title: '',
// 	order: ['1', '2', '3'],
// 	values: {
// 		1: { type: '' },
// 		2: { type: '' },
// 		3: { type: '' },
// 	}
// };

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
		</div>
	);
};
