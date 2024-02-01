import { FocusEvent, KeyboardEvent, useMemo, useState } from 'react';
import cn from 'classnames';

import { Button } from '../Button/Button';
import { generateSequence } from 'shared/lib/helpers/array/generateSequence';
import { Input } from '../Input/ControlledInput';

import cls from './Pagination.module.scss';

interface PaginationProps {
	totalPages: number;
	currentPage: number;
	elPerPage: number;
	onPageChange: (page: number) => void;
}

const Pagination = ({
	totalPages,
	currentPage,
	elPerPage,
	onPageChange,
}: PaginationProps) => {
	const [inputPage, setInputPage] = useState('');

	const moreThanFive = totalPages > 5;

	const handlePageChange = (page: number) => {
		setInputPage('');
		onPageChange(page);
	};

	const pages = useMemo(() => {
		const startPage = Math.max(currentPage - 2, 1);
		const endPage = Math.min(startPage + 3, totalPages - 1);

		return Array.from(generateSequence(startPage, endPage));
	}, [currentPage, totalPages]);

	return (
		<div className={cls.paginationContainer}>
			{(
				<>
					{moreThanFive &&
						<>
							<Button disabled={currentPage === totalPages} onClick={() => handlePageChange(1)}>
								{'<<'}
							</Button>
							<Button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>
								{'<'}
							</Button>
						</>
					}
					{pages.map((page) => (
						<Button key={page}
							onClick={() => handlePageChange(page)}
							disabled={currentPage === page}
							className={cn({ active: page === currentPage })}
						>
							{page}
						</Button>
					))}
					{moreThanFive &&
						<>
							<Input
								type="number"
								value={inputPage} onChange={(value: string) => {
									if (value === '' || (parseInt(value, 10) >= 1 && parseInt(value, 10) <= totalPages)) {
										setInputPage(value);
									}
								}}
								onBlur={(event: FocusEvent<HTMLInputElement>) => {
									const page = +event.target.value;
									page && onPageChange(+page);
								}}
								onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
									if (event.key === 'Enter') {
										const inputElement = event.target as HTMLInputElement;
										onPageChange(+inputElement.value);
										setInputPage('');
									}
								}}
								min="1"
								max={totalPages}
								className={cls.paginationInput} />
						</>
					}
					<Button disabled={currentPage === totalPages} onClick={() => handlePageChange(totalPages)}>
						{totalPages}
					</Button>
					{moreThanFive &&
						<Button disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)}>
							{'>'}
						</Button>
					}
				</>
			)}
		</div>
	);
};

export default Pagination;
