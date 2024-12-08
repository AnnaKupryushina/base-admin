import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Select } from 'shared/ui/Select/ControlledSelect';

import { TemplateType } from '../../model/types/Type';
import { fetchTemplatesTitles } from 'entities/Template/model/services/fetchTemplateTitles';
import { getTemplatesSelect, templateTitleActions } from '../../model/slice/templatesTitleSlice';

interface SelectTemplateProps {
	className: string;
	value: number | null;
	setValue: React.Dispatch<React.SetStateAction<number>>;
	type: TemplateType;
	active?: boolean;
}

export const SelectTemplate = ({ 
	className, 
	value, 
	setValue, 
	type, 
	active 
}: SelectTemplateProps) => {
	const dispatch = useAppDispatch();

	const templates = useSelector(getTemplatesSelect);

	useEffect(() => {
		dispatch(templateTitleActions.reset()); 
		dispatch(fetchTemplatesTitles(active ? { active: true } : undefined));
	}, [dispatch, active, type]); 


	return (
		<Select<number | null>
			className={className}
			label='Выберите шаблон'
			options={[
				{ value: null, label: ''},
				...templates
			]}
			onChange={setValue}
			value={value}
		/>
	);
};