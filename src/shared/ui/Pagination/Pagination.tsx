import React, { useState } from 'react';

import { Button } from '../Button/Button';
import { Input } from '../Input/ControlledInput';

import cls from './Pagination.module.scss';

interface PaginationProps {
	totalPages: number;
	currentPage: number;
	elPerPage: number;
	onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
	totalPages,
	currentPage,
	elPerPage,
	onPageChange,
}) => {
	const [inputPage, setInputPage] = useState('');

	const handleInputChange = (value: string) => {
		if (value === '' || (parseInt(value, 10) >= 1 && parseInt(value, 10) <= totalPages)) {
			setInputPage(value);
		}
	};

	const handlePageChange = (page: number) => {
		setInputPage('');
		onPageChange(page);
	};

	const generatePages = () => {
		const pages: number[] = [];
		const startPage = Math.max(currentPage - 2, 1);
		const endPage = Math.min(startPage + 3, totalPages - 1);

		for (let i = startPage; i <= endPage; i++) {
			pages.push(i);
		}

		return pages;
	};
	const pages = generatePages();

	return (
		<div className={cls.paginationContainer}>
			{totalPages > 4 && (
				<>
					<Button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>
            Prev
					</Button>
					{pages.map((page) => (
						<Button key={page} onClick={() => handlePageChange(page)} disabled={currentPage === page}>
							{page}
						</Button>
					))}
					<Input
						type="number"
						value={inputPage}
						onChange={handleInputChange}
						min="1"
						max={totalPages.toString()}
						className={cls.paginationInput}
					/>
					<Button onClick={() => handlePageChange(Number(inputPage))}>→</Button>
					<Button
						onClick={() => handlePageChange(totalPages)}
						disabled={currentPage === totalPages}
					>
						{totalPages}
					</Button>
					<Button
						disabled={currentPage === totalPages}
						onClick={() => handlePageChange(currentPage + 1)}
					>
            Next
					</Button>
				</>
			)}
		</div>
	);
};

export default Pagination;
