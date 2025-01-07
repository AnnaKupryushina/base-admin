import { useEffect } from 'react';
import { useSelector } from 'react-redux';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Select } from 'shared/ui/Select/ControlledSelect';

import { TemplateType } from '../../model/types/Type';
import { fetchTemplatesTitles } from 'entities/Template/model/services/fetchTemplateTitles';
import { selectActiveTemplates, selectAllTemplates } from '../../model/slice/templatesTitleSlice';
import { StateSchema } from 'app/providers/StoreProvider/config/StateSchema';

interface SelectTemplateProps {
	className: string;
	value: number | null;
	setValue: React.Dispatch<React.SetStateAction<number>>;
	type: TemplateType;
	active?: boolean;
}

export const SelectTemplate = ({ className, value, setValue, active }: SelectTemplateProps) => {
	const dispatch = useAppDispatch();
  
	const templates = useSelector((state: StateSchema) =>
	active === undefined
	  ? selectAllTemplates(state)
	  : selectActiveTemplates(state)
  );
  
  useEffect(() => {
	dispatch(fetchTemplatesTitles({ active }));
  }, [dispatch, active]);
  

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