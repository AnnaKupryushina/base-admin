// import { forwardRef, RefObject } from 'react';
// import { Controller, useFormContext } from 'react-hook-form';

// export interface FieldWrapperProps {
// 	name: string;
// 	label?: string;
//     element: JSX.Element;
// }

// const FieldWrapperBase = <T, >({
// 	name,
// 	label,
//     element: Element,
// 	...rest
// }: FieldWrapperProps,
// ref: RefObject<T>): JSX.Element => {
// 	const { control, register, getValues } = useFormContext();

// 	return (
// 		<Controller
// 			name={name}
// 			control={control}
// 			render={({ field, fieldState: { error } }) => (
// 				<Element
// 					{...rest}
// 					{...register(name)}
// 					{...field}
// 					ref={ref}
// 					error={error?.message}
// 					//className={cn({ [cls.indents]: !rest.hidden })}
// 				/>
// 			)}
// 		/>
// 	);
// };

// export const FieldWrapper = forwardRef(FieldWrapperBase);


export {};
