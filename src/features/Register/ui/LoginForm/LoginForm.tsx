// import { memo, useCallback } from 'react';
// import { useSelector } from 'react-redux';
// import { AnyAction } from '@reduxjs/toolkit';
// import cn from 'classnames';

// import { Button, ButtonVariant } from 'shared/ui/Button';
// import { Input } from 'shared/ui/Input/ControlledInput';
// import { Text, TextTheme } from 'shared/ui/Text/Text';
// import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

// import { loginByUsername } from '../../model/services/loginByUsername/loginByUsername';
// import { loginActions } from '../../model/slice/loginSlice';
// import { getLoginState } from '../../model/selectors/getLoginState/getLoginState';

// import cls from './LoginForm.module.scss';

// interface LoginFormProps {
// 	className?: string;
// 	onSuccess: () => void;
// }

// export const LoginForm = memo(({
// 	className,
// 	onSuccess,
// }: LoginFormProps) => {
// 	const dispatch = useAppDispatch();
// 	const { userName, password, isLoading, error } = useSelector(getLoginState);

// 	const onChangeUsername = useCallback((value: string) => {
// 		dispatch(loginActions.setUsername(value));
// 	}, [dispatch]);

// 	const onChangePassword = useCallback((value: string) => {
// 		dispatch(loginActions.setPassword(value));
// 	}, [dispatch]);

// 	const onLoginClick = useCallback(() => {
// 		const result = dispatch(loginByUsername({ userName, password }) as unknown as AnyAction);

// 		if (result.meta?.requestStatus === 'fulfilled') {
// 			onSuccess();
// 		}
// 	}, [dispatch, onSuccess, password, userName]);

// 	return (
// 		<div className={cn(cls.loginForm, className)}>
// 			{error &&
// 				<Text
// 					text={error}
// 					theme={TextTheme.Error}
// 				/>
// 			}
// 			<Input
// 				placeholder='Логин'
// 				className={cls.input}
// 				onChange={onChangeUsername}
// 				value={userName}
// 			/>
// 			<Input
// 				placeholder='Пароль'
// 				className={cls.input}
// 				onChange={onChangePassword}
// 				value={password}
// 			/>
// 			<Button
// 				className={cls.loginBtn}
// 				variant={ButtonVariant.Contained}
// 				onClick={onLoginClick}
// 				disabled={isLoading}
// 			>
// 				Войти
// 			</Button>
// 		</div>
// 	);
// });
export {};
