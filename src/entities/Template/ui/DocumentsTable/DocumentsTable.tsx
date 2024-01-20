import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

import Table from 'shared/ui/Table/Table';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';

import { fetchTemplate } from '../../model/services/fetchTemplate';
import { fetchDocuments } from '../../model/services/fetchDocuments';
import { getDocuments } from '../../model/slice/documentsSlice';
import { getTemplate } from '../../model/selectors';

import cls from './DocumentsTable.module.scss';

export const DocumentsTable = ({ templateId }: { templateId: string }) => {
	const dispatch = useAppDispatch();

	const documents = useSelector(getDocuments.selectAll);
	const template = useSelector(getTemplate);

	const columns = useMemo(() => {
		let list = [{ id: '1', Header: 'Название', accessor: 'Название' }];
		const fields = template.fields;

		template.order.forEach(id => {
			list = [...list, { id, Header: fields[id].label, accessor: fields[id].label }];
		});

		return list;
	}, [template]);

	const data = useMemo(() => {
		return documents.map(document => ({ id: String(document.id), ...document.values }));
	}, [documents]);

	useEffect(() => {
		dispatch(fetchTemplate(templateId));
		dispatch(fetchDocuments(templateId));
	}, [dispatch, templateId]);

	return (
		<div className={cls.tableContainer}> {/* TODO move inside shared component? */}
			<div className={cls.scrollContainer}>
				<Table
					tableColumns={columns}
					data={data}
				/>
			</div>
		</div>
	);
};
