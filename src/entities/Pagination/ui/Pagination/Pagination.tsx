import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { ActionCreator, AnyAction, AsyncThunkAction } from '@reduxjs/toolkit';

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

interface PaginationProps <T extends HasTemplateId, P extends Function>{
	request: ReturnType<ActionCreator<P>>;
	params: T;
}

export const Pagination = <T extends HasTemplateId, P extends Function>({ request, params }: PaginationProps<T, P>) => {
	const dispatch = useAppDispatch();

	const pagination = useSelector(getPagination);

	const [size, setSize] = useState(ElPerPage.Ten);
	const [page, setPage] = useState(1);

	useEffect(() => {
		params.templateId && dispatch(request({ ...params, size, page }));
	}, [request, params, dispatch, size, page]);

	return (
		<>
		{
					pagination && (
						<PaginationShared
							className={cls.pagination}
							totalPages={pagination.totalPages}
							currentPage={page}
							setElPerPage={setSize}
							elPerPage={size}
							onPageChange={setPage}
						/>
					)			
		}
		</>
	);
};
