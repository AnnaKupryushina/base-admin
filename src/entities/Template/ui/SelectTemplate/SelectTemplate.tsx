import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Select } from 'shared/ui/Select/ControllesSelect';

//import { getTemplatesSelect } from '../../model/selectors';
import { fetchTemplates } from '../../model/services/fetchTemplates';
import { getTemplatesSelect } from 'entities/Template/model/slice/templatesSlice';

interface SelectTemplateProps {
	className: string;
	value: number;
	setValue: React.Dispatch<React.SetStateAction<number>>;
}

export const SelectTemplate = ({ className, value, setValue }: SelectTemplateProps) => {
	const dispatch = useAppDispatch();

	const templates = useSelector(getTemplatesSelect);

	useEffect(() => {
		dispatch(fetchTemplates());
	}, [dispatch]);

	return (
		<Select<number>
			className={className}
			label='Select a template'
			options={[
				{ value: null, label: '' },
				...templates,
			]}
			onChange={setValue}
			value={value}
		/>
	);
};
