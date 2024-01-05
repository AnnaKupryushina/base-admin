import { useMemo, useState } from 'react';

import BusinessProcessesIcon from 'shared/assets/icons/businessProcesses.svg';
import CommunicationsIcon from 'shared/assets/icons/communications.svg';
import { useToggle } from 'shared/lib/hooks/useToggle';
import Table from 'shared/ui/Table/Table';
import { TabsContainer } from 'layouts/User';

import { businessProcessOptions, communicationProcessOptions } from '../model/types/BusinessProcess';
import { BusinessProcessModal } from './BusinessProcessModal/BusinessProcessModal';
import { TemplateModal } from './TemplateModal/TemplateModal';
import { initCommunicationColumns, initCommunicationRows, initialColumns, initialRows } from './constants';

import cls from './BusinessProcess.module.scss';

const TABS = [
	{
		id: 0,
		title: 'Бизнес-процессы',
		icon: BusinessProcessesIcon,
		buttonText: 'Добавить Бизнес-процесс',
		dropdownChoices: businessProcessOptions,
	},
	{
		id: 1,
		title: 'Коммуникации',
		icon: CommunicationsIcon,
		buttonText: 'Добавить Коммуникацию',
		dropdownChoices: communicationProcessOptions,
	}
];

export const BusinessProcessPage = () => {
	const [activeTab, setActive] = useState(TABS[0]);
	const [templateId, setTemplateId] = useState<string | null>(null);

	const [isChooseElTypeModalOpen, toggleChooseElTypeModal] = useToggle(false);
	const [isOpenTemplate, setOpenTemplate] = useToggle(false);

	const columns = useMemo(() => activeTab.id === 0 ? initialColumns : initCommunicationColumns, [activeTab.id]);
	const data = useMemo(() => activeTab.id === 0 ? initialRows : initCommunicationRows, [activeTab.id]);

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
				dropdownOptions={activeTab.dropdownChoices}
				setOpenTemplate={setOpenTemplate}
				setTemplateId={setTemplateId}
				templateId={templateId}
			/>
			<TemplateModal
				key={templateId}
				isOpen={isOpenTemplate}
				onClose={setOpenTemplate}
				templateId={templateId}
			/>
		</>
	);
};
