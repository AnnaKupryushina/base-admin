import { useCallback, useState } from 'react';
import cn from 'classnames';

import cls from './Template.module.scss';
//import { InputA } from './Blocks/Input/Input';
//import { useForm } from 'react-hook-form';
import { FieldsGroup } from './FieldsGroup';
import { EditingContext } from './FieldsGroup/context';


interface TemplateProps {
	className?: string;
}

export const Template = ({ className }: TemplateProps) => {
	//const { register, handleSubmit, formState: { errors } } = useForm();

	const [order, setOrder] = useState([]);

	const [isEditing, setIsEditing] = useState(true);

	//const onSubmit = (data: any) => console.log(data);
	//console.log(errors);


	return (
		<EditingContext.Provider value={isEditing}>
			<div>
				<FieldsGroup 
					order={order} 
					setOrder={setOrder}			
				/>
				{/* <form onSubmit={handleSubmit(onSubmit)}>
				<InputA />
				{/* <input type="text" placeholder="Last name" {...register('Last name', {required: true, maxLength: 100})} />
				<input type="text" placeholder="Email" {...register('Email', {required: true, pattern: /^\S+@\S+$/i})} />
				<input type="tel" placeholder="Mobile number" {...register('Mobile number', {required: true, minLength: 6, maxLength: 12})} />
				<select {...register('Title', { required: true })}>
					<option value="Mr">Mr</option>
					<option value="Mrs">Mrs</option>
					<option value="Miss">Miss</option>
					<option value="Dr">Dr</option>
				</select>
				<input {...register('Developer', { required: true })} type="radio" value="Yes" />
				<input {...register('Developer', { required: true })} type="radio" value="No" />

				<input type="submit" /> 
			</form> */}
			</div>
		</EditingContext.Provider>
	);
};
