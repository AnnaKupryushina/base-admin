import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { AnyAction } from '@reduxjs/toolkit';

import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch';
import PaginationShared, { ElPerPage } from 'shared/ui/Pagination/Pagination';
import { getPagination } from 'entities/Pagination/model/selectors';

import cls from './Pagination.module.scss';

export interface Pagination {
	size: ElPerPage;
	page: number;
}

interface HasTemplateId {
	templateId: number;
}

interface PaginationProps <T extends HasTemplateId, P extends Pagination>{
	request: (params: P) => AnyAction;
	params: T;
}

export const Pagination = <T extends HasTemplateId, P extends Pagination>({ request, params }: PaginationProps<T, P>) => {
	const dispatch = useAppDispatch();

	const pagination = useSelector(getPagination);

	const [size, setSize] = useState(ElPerPage.Ten);
	const [page, setPage] = useState(1);

	useEffect(() => {
		params.templateId && dispatch(request({ ...params, size, page } as T & P));
	}, [request, params, dispatch, size, page]);

	return (pagination && (
		<PaginationShared
			className={cls.pagination}
			totalPages={pagination.totalPages}
			currentPage={page}
			setElPerPage={setSize}
			elPerPage={size}
			onPageChange={setPage}
		/>
	));
};
