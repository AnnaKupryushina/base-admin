import cn from 'classnames';

import cls from './PageError.module.scss';

interface PageErrorProps {
    className?: string;
}

export const PageError = ({ className }: PageErrorProps) => {
	const reloadPage = () => {
		location.reload();
	};

	return (
		<div className={cn(cls.pageError, className)}>
			<div className={cls.text}>Произошла непредвиденная ошибка</div>
			<button 
				onClick={reloadPage}
				className={cls.button}
			>
				Обновить страницу
			</button>
		</div>
	);
};
