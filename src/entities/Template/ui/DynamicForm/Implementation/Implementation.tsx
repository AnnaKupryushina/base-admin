import { useState } from 'react';
import cn from 'classnames';
import { FormProvider, UseFormReturn, useFormContext } from 'react-hook-form';

import { BlockPath } from 'shared/ui/Form';

import { RenderElement } from '../Components/RenderElement/RenderElement';
import { Status, TemplateView } from '../../../model/types/Status';
import { FormData } from '../../../model/types/FormData';

import cls from '../Template/Template.module.scss'; //fix

export const Implementation = ({ methods }: { methods: UseFormReturn<FormData> }) => {
	const [order, setOrder] = useState<string[]>([]);

	const { getValues } = useFormContext();

	return (
		<FormProvider {...methods}>
			<div className={cls.container}>
				<div className={cls.title}>{getValues(BlockPath.Title)}</div>
				<div className={cn(cls.form)}> {/*// , className*/}
					{/* <ScrollToError /> */}
					{order.map((keyOfBlock, index) => (
						<RenderElement
							key={keyOfBlock}
							keyOfBlock={keyOfBlock}
							index={index}
							setOrder={setOrder}
							initialStatus={Status.User}
							type={TemplateView.Implementation}
						/>
					))}
				</div>
			</div>
		</FormProvider>
	);
};
