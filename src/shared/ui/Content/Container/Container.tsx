import { PropsWithChildren } from 'react';

import cls from './Container.module.scss';

export const Container = ({ children }: PropsWithChildren) => {
	return (
		<div className={cls.container}>
			{children}
		</div>
	);
};
