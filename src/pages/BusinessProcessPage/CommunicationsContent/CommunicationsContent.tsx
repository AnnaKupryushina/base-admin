import { useState, useEffect } from 'react';
import { DropResult, DragDropContext, Droppable } from 'react-beautiful-dnd';

import Table from 'shared/ui/Table/Table';

import cls from './CommunicationsContent.module.scss';

const CommunicationsContent = () => {

	const initCommunicationRows = [
		{
			id: '85',
			name: 'Communication 1',
			recipient: 'Recipient 1',
			post: 'Post 1',
			dueDate: '2023-12-31',
			priority: 'High',
			decision: 'Decision 1',
		},
		{
			id: '86',
			name: 'Communication 2',
			recipient: 'Recipient 2',
			post: 'Post 2',
			dueDate: '2023-11-15',
			priority: 'Medium',
			decision: 'Decision 2',
		},
		{
			id: '48',
			name: 'Communication 2',
			recipient: 'Recipient 2',
			post: 'Post 2',
			dueDate: '2023-11-15',
			priority: 'Medium',
			decision: 'Decision 2',
		},
	];

	const initCommunicationColumns = [
		{
			id: '17584',
			Header: 'Наименование',
			accessor: 'name',
		},
		{
			id: '2758',
			Header: 'Кому',
			accessor: 'recipient',
		},
		{
			id: '389675',
			Header: 'Пост',
			accessor: 'post',
		},
		{
			Header: 'Срок выполнения',
			accessor: 'dueDate',
		},
		{
			Header: 'Приоритет',
			accessor: 'priority',
		},
		{
			Header: 'Решение',
			accessor: 'decision',
		},
	];

	const [communicationRows, setCommunicationRows] = useState(() => {
		const storedCommunicationRows = localStorage.getItem('communicationRows');
		return storedCommunicationRows ? JSON.parse(storedCommunicationRows) : initCommunicationRows;
	});

	const [communicationColumns, setCommunicationColumns] = useState(() => {
		const storedCommunicationColumns = localStorage.getItem('communicationColumns');
		return storedCommunicationColumns ? JSON.parse(storedCommunicationColumns) : initCommunicationColumns;
	});

	useEffect(() => {
		localStorage.setItem('communicationRows', JSON.stringify(communicationRows));
		localStorage.setItem('communicationColumns', JSON.stringify(communicationColumns));
	}, [communicationRows, communicationColumns]);

	const handleDragEnd = (result: DropResult) => {

		if (!result.destination) {
			return; 
		}
		if (result.type === 'COLUMN') {
			const newCommunicationColumns = Array.from(communicationColumns);
			const [reorderedColumn] = newCommunicationColumns.splice(result.source.index, 1);
			newCommunicationColumns.splice(result.destination.index, 0, reorderedColumn);
			setCommunicationColumns(newCommunicationColumns);
		} else {
			const newCommunicationRows = Array.from(communicationRows);
			const [reorderedRows] = newCommunicationRows.splice(result.source.index, 1);
			newCommunicationRows.splice(result.destination.index, 0, reorderedRows);
			setCommunicationRows(newCommunicationRows);
		}
	};

	return (
		<DragDropContext onDragEnd={handleDragEnd}>
			<div className={cls.tableContainer}>
				<div className={cls.scrollContainer}>
					<Droppable droppableId='ROOT' type="group">
						{(provided: any) => (
							<div ref={provided.innerRef} {...provided.droppableProps}>
								<Table columns={communicationColumns} data={communicationRows}/>
							</div>
						)}
					</Droppable>
				</div>
			</div>
		</DragDropContext>
	);
};

export default CommunicationsContent;
