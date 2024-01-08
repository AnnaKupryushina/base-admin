import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Select } from 'shared/ui/Select/ControllesSelect';
import { TemplateType } from 'entities/Template/model/types/Type';

import { getTemplatesSelect } from '../../model/slice/templatesSlice';
import { fetchTemplates } from '../../model/services/fetchTemplates';

interface SelectTemplateProps {
	className: string;
	value: string;
	setValue: React.Dispatch<React.SetStateAction<string>>;
	type: TemplateType;
}

export const SelectTemplate = ({ className, value, setValue, type }: SelectTemplateProps) => {
	const dispatch = useAppDispatch();

	const templates = useSelector(getTemplatesSelect);

	useEffect(() => {
		dispatch(fetchTemplates(type));
	}, [dispatch, type]);

	return (
		<Select<string>
			className={className}
			label='Выберите шаблон'
			options={[
				{ value: null, label: '' },
				...templates,
			]}
			onChange={setValue}
			value={value}
		/>
	);
};
