import { useMemo, useState } from 'react';

import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';
import { useToggle } from 'shared/lib/hooks/useToggle';
import Table from 'shared/ui/Table/Table';
import { TemplateType } from 'entities/Template';
import { TabsContainer } from 'layouts/User';

import { BusinessProcessModal } from './BusinessProcessModal/BusinessProcessModal';
import { TemplateModal } from './TemplateModal/TemplateModal';
import { initCommunicationColumns, initCommunicationRows, initialColumns, initialRows } from './constants';

import cls from './BusinessProcess.module.scss';

const TABS = [
	{
		type: TemplateType.Business,
		title: 'Бизнес-процессы',
		icon: BusinessProcessesIcon,
		buttonText: 'Добавить Бизнес-процесс',
	},
	{
		type: TemplateType.Communications,
		title: 'Коммуникации',
		icon: CommunicationsIcon,
		buttonText: 'Добавить Коммуникацию',
	}
];

export const BusinessProcessPage = () => {
	const [activeTab, setActive] = useState(TABS[0]);
	const [templateId, setTemplateId] = useState<string | null>(null);

	const [isChooseElTypeModalOpen, toggleChooseElTypeModal] = useToggle(false);
	const [isOpenTemplate, setOpenTemplate] = useToggle(false);

	const columns = useMemo(() => activeTab.type === TemplateType.Business ? initialColumns : initCommunicationColumns, [activeTab.type]);
	const data = useMemo(() => activeTab.type === TemplateType.Business ? initialRows : initCommunicationRows, [activeTab.type]);

	return (
		<>
			<TabsContainer
				tabs={TABS}
				activeTab={activeTab}
				setActive={setActive}
				onClick={toggleChooseElTypeModal}
			>
				<div className={cls.tableContainer}> {/* TODO move inside shared component? */}
					<div className={cls.scrollContainer}>
						<Table
							tableColumns={columns}
							data={data}
						/>
					</div>
				</div>
			</TabsContainer>
			<BusinessProcessModal
				key={activeTab.title}
				isOpen={isChooseElTypeModalOpen}
				onClose={toggleChooseElTypeModal}
				type={activeTab.type}
				setOpenTemplate={setOpenTemplate}
				setTemplateId={setTemplateId}
				templateId={templateId}
			/>
			<TemplateModal
				key={templateId}
				isOpen={isOpenTemplate}
				onClose={() => {
					setOpenTemplate();
					setTemplateId(null);
				}}
				templateId={templateId}
			/>
		</>
	);
};
