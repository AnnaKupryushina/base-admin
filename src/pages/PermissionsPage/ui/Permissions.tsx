import { NestedCheckBox } from 'shared/ui/CheckBox/Nested/NestedCheckbox';
import { permissionsData } from 'entities/User/model/permStructure';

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
