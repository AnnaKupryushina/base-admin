import { NestedCheckBox } from 'shared/ui/CheckBox/NestedCheckbox';
import { permissionsData } from 'entities/User/model/permStructure';
import { useEffect, useRef, useState } from 'react';

import cls from './Permission.module.scss';

export const PermissionsPage = () => {
	return (
		<div className={cls.container}>
			{permissionsData.map((blockData, index) => (
				<NestedCheckBox
					key={index}
					index={index}
					parentElNumber={`${index + 1}`}
					label={blockData.title}
					items={blockData.nested}
					containerClassName={cls.permissionBlock}
					className={cls.permissionHeader}
				/>
			))}
		</div>
	);
};

// export const PermissionsPage = () => {
// 		const [checkedItems, setCheckedItems] = useState({});
	  
// 		// Обновление состояния чекбоксов
// 		const updateState = (name: any, checked: string | boolean) => {
// 		  setCheckedItems(prevState => ({
// 			...prevState,
// 			[name]: checked,
// 		  }));
// 		};
	  
// 		// Рекурсивное изменение состояния всех дочерних элементов
// 		const handleParentChange = (items: any[], checked: string | boolean) => {
// 		  items.forEach(item => {
// 			updateState(item.name, checked);
// 			if (item.nested) {
// 			  handleParentChange(item.nested, checked);
// 			}
// 		  });
// 		};
	  
// 		// Определение состояния родительского чекбокса на основе дочерних
// 		const updateParentState = (items: any[]) => {
// 		  items.forEach(item => {
// 			if (item.nested) {
// 				//@ts-ignore
// 			  const allChecked = item.nested.every((nestedItem: { name: string | number; }) => checkedItems[nestedItem.name]);
// 			  //@ts-ignore
// 			  const allUnchecked = item.nested.every((nestedItem: { name: string | number; }) => !checkedItems[nestedItem.name]);
	  
// 			  if (allChecked) {
// 				updateState(item.name, true);
// 			  } else if (allUnchecked) {
// 				updateState(item.name, false);
// 			  } else {
// 				updateState(item.name, 'indeterminate');
// 			  }
// 			  // Рекурсивное обновление состояния родителей на более высоком уровне
// 			  updateParentState(item.nested);
// 			}
// 		  });
// 		};
	  
// 		// Обработка изменения состояния чекбокса
// 		const handleCheckboxChange = (item: { name: any; nested: any[]; }, checked: string | boolean) => {
// 		  updateState(item.name, checked);
	  
// 		  if (item.nested) {
// 			// Если это родительский чекбокс, обновляем все дочерние элементы
// 			handleParentChange(item.nested, checked);
// 		  }
// 		  // Обновляем состояние всех родителей
// 		  updateParentState(permissionsData);
// 		};
	  
// 		const renderCheckboxes = (items: any[]) => {
// 		  return items.map(item => {
// 			//@ts-ignore
// 			const isChecked = checkedItems[item.name] === true;
// 			//@ts-ignore
// 			const isIndeterminate = checkedItems[item.name] === 'indeterminate';
	  
// 			const checkboxRef = useRef(null);
	  
// 			useEffect(() => {
// 			  if (checkboxRef.current) {
// 				checkboxRef.current.indeterminate = isIndeterminate;
// 			  }
// 			}, [isIndeterminate]);
	  
// 			return (
// 			  <div key={item.name} style={{ marginLeft: item.nested ? 20 : 0 }}>
// 				<label>
// 				  <input
// 					type="checkbox"
// 					checked={isChecked}
// 					onChange={() => handleCheckboxChange(item, !isChecked)}
// 					ref={checkboxRef}
// 				  />
// 				  {item.title}
// 				</label>
// 				{item.nested && (
// 				  <div style={{ marginLeft: 20 }}>
// 					{renderCheckboxes(item.nested)}
// 				  </div>
// 				)}
// 			  </div>
// 			);
// 		  });
// 		};
	  
// 		return (
// 		  <div>
// 			{renderCheckboxes(permissionsData)}
// 		  </div>
// 		);
// 	  };
