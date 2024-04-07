import { permissionsData } from 'entities/User/model/permStructure';
import { PermissionBlock } from 'shared/ui/PermissionBlock/PermissionBlock';

import cls from './Permission.module.scss';

export const PermissionsPage = () => {
	return (
		<div className={cls.container}>
			{permissionsData.map((blockData, index) => (
				<PermissionBlock key={index} blockIndex={index} blockData={blockData} />
			))}
		</div>
	);
};


