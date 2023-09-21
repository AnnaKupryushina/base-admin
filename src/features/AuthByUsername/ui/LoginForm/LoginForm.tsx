import { memo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnyAction } from '@reduxjs/toolkit';
import cn from 'classnames';

import { Button, ButtonTheme } from 'shared/ui/Button/Button';
import { Input } from 'shared/ui/Input/Input';
import { Text } from 'shared/ui/Text/Text';

import { loginByUsername } from '../../model/services/loginByUsername/loginByUsername';
import { loginActions } from '../../model/slice/loginSlice';
import { getLoginState } from '../../model/selectors/getLoginState/getLoginState';

import cls from './LoginForm.module.scss';

interface LoginFormProps {
    className?: string;
}

export const LoginForm = memo(({ 
	className,
}: LoginFormProps) => {
	const dispatch = useDispatch();
	const { userName, password, isLoading, error } = useSelector(getLoginState);

	const onChangeUsername = useCallback((value: string) => {
		dispatch(loginActions.setUsername(value));
	}, [dispatch]);

	const onChangePassword = useCallback((value: string) => {
		dispatch(loginActions.setPassword(value));
	}, [dispatch]);

	const onLoginClick = useCallback(() => {
		dispatch(loginByUsername({ userName, password }) as unknown as AnyAction);
	}, [dispatch, password, userName]);

	return (
		<div className={cn(cls.LoginForm, className)}>
			{error && <Text text={error} />}
			<Input 
				placeholder='Login'
				className={cls.input} 
				onChange={onChangeUsername} 
				value={userName}
			/>
			<Input 
				placeholder='Password' 
				className={cls.input} 
				onChange={onChangePassword} 
				value={password}
			/>
			<Button  
				className={cls.loginBtn} 
				theme={ButtonTheme.Outlined}
				onClick={onLoginClick}
				disabled={isLoading}
			>
				Login
			</Button>
		</div>
	);
});
