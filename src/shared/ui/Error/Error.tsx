import cls from './Error.module.scss';

export const Error = ({ error }: { error: string }) => {
	return (
		typeof error === 'string' &&
			<div role='alert' className={cls.error}>{error}</div>
	);
};
