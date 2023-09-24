import cn from 'classnames';

//import { Profile } from 'entities/Profile';

import cls from './Profile.module.scss';
import { ContainerHeader } from 'shared/ui/ContainerHeader/ContainerHeader';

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
			<ContainerHeader 
				title='Профиль'
				buttonText='Редактировать'
			/>
		</div>
	);
};
