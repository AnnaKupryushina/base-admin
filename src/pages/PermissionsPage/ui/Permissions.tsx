import { permissionsData } from 'entities/User/model/permStructure';
import PermissionBlock from 'shared/ui/PermissionBlock/PermissionBlock';

export const PermissionsPage = () => {
	return (
		<div>
			{permissionsData.map((blockData, index) => (
				<PermissionBlock key={index} blockIndex={index} blockData={blockData} />
			))}
		</div>
	);
};

export default PermissionsPage;

