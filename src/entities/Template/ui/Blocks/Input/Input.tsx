import cn from 'classnames';
import { useForm } from 'react-hook-form';

import { Input } from 'shared/ui/Input/Input';

import cls from './Input.module.scss';

interface InputProps {
	className?: string;
}

export const InputA = ({ className }: InputProps) => {
	const { register, handleSubmit, formState: { errors } } = useForm();

	return (
		<div className={cn(cls.Input, className)}>
			{/* <Input {...register('First name', { required: true, maxLength: 80 })}  /> */}
		</div>
	);
};
