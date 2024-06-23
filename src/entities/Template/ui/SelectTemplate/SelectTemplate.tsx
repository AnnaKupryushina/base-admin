import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { StylesConfig } from 'react-select';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Select } from 'shared/ui/Select/ControlledSelect';

import { TemplateType } from '../../model/types/Type';
import { fetchTemplates } from '../../model/services/fetchTemplates';
import { getTemplatesSelect } from '../../model/slice/templatesTitleSlice';

interface SelectTemplateProps {
	className: string;
	value: number | null; // Allow null values for the 'value' prop
	setValue: React.Dispatch<React.SetStateAction<number>>;
	type: TemplateType;
}

export const SelectTemplate = ({ className, value, setValue, type }: SelectTemplateProps) => {
	const dispatch = useAppDispatch();

	const templates = useSelector(getTemplatesSelect);

	useEffect(() => {
		dispatch(fetchTemplates(type));
	}, [dispatch, type]);

	return (
		<Select<number | null>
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
