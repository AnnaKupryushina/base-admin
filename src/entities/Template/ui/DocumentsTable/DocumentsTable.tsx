import { useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

import Table from 'shared/ui/Table/Table';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import { Loader } from 'shared/ui/Loader';
import { Pagination } from 'entities/Pagination/ui/Pagination/Pagination';

import { fetchTemplate } from '../../model/services/fetchTemplate';
import { ParamsDocument, fetchDocuments } from '../../model/services/fetchDocuments';
import { getDocuments } from '../../model/slice/documentsSlice';
import { getDocumentslsIsLoading, getTemplate } from '../../model/selectors';

import cls from './DocumentsTable.module.scss';
import { PageAble } from 'shared/models/Pageable';
import { ElPerPage } from 'shared/ui/Pagination/Pagination';

const mapData = (columns: { id: string }[], headerToObj: Record<string, string>, title: string) => {
	const data = columns.map(elem => {
		return Object.entries(elem).reduce((accumulator, [key, value]) => {
			const fieldName = headerToObj[key];

			return fieldName ? ({ ...accumulator, [fieldName]: value }) : accumulator;
		}, { id: elem.id, 'Название': title });
	});

	return data;
};

export const DocumentsTable = ({ templateId }: { templateId: number }) => {
	const dispatch = useAppDispatch();

	const documents = useSelector(getDocuments.selectAll);
	const areDocumentsLoading = useSelector(getDocumentslsIsLoading);

	const template = useSelector(getTemplate);

	const columns = useMemo(() => {
		let list = [{ id: '1', Header: 'Название', accessor: 'Название' }];
		const fields = template.fields;

		template.order.forEach(id => {
			list = [...list, { id, Header: fields[id].label, accessor: fields[id].label }];
		});

		return list;
	}, [template]);

	const columnsToObj = useMemo(() => columns.reduce((accumulator, element) =>  ({ ...accumulator, [element.id]: element.accessor }), {}), [columns]);

	const data = useMemo(() => {
		if (templateId) {
			const data = documents.map(document => ({ id: String(document.id), ...document.values }));
			const transformedData = mapData(data, columnsToObj, template.title);

			return transformedData;

		} else {
			return [];
		}
	}, [documents, columnsToObj, template.title, templateId]);

	useEffect(() => {
		if (templateId) {
			dispatch(fetchTemplate(templateId));
			//dispatch(fetchDocuments(templateId));
		}
	}, [dispatch, templateId]);

	const params = useMemo(() => ({ templateId }), [templateId]);

	return (
		<div className={cls.tableContainer}> {/* TODO move inside table shared component? */}
			<div className={cls.scrollContainer}>
				{areDocumentsLoading
					? <Loader />
					: <Table
						tableColumns={columns}
						data={data}
					/>
				}
				{templateId &&
					<Pagination<{templateId: number}, ParamsDocument>
						request={(params) => void fetchDocuments(params)}
						params={params}
					/>
				}
			</div>
		</div>
	);
};
