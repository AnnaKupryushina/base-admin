import { FocusEvent, KeyboardEvent, useMemo, useState } from 'react';
import cn from 'classnames';

import { generateSequence } from 'shared/lib/helpers/array/generateSequence';

import { Button } from '../Button/Button';
import { Input } from '../Input/ControlledInput';
import { Select } from '../Select/ControlledSelect';

import cls from './Pagination.module.scss';

export enum ElPerPage {
  Ten = '10',
  Twenty = '20',
  Fifty = '50',
}

const elPerPageOptions = [
  { value: ElPerPage.Ten, label: ElPerPage.Ten },
  { value: ElPerPage.Twenty, label: ElPerPage.Twenty },
  { value: ElPerPage.Fifty, label: ElPerPage.Fifty },
];

interface PaginationProps {
  className: string;
  totalPages: number;
  currentPage: number;
  elPerPage: ElPerPage;
  setElPerPage: (el: ElPerPage) => void;
  onPageChange: (page: number) => void;
}

const Pagination = ({ className, totalPages, currentPage, elPerPage, setElPerPage, onPageChange }: PaginationProps) => {
  const [inputPage, setInputPage] = useState('');

  const moreThanFive = totalPages > 5;
  const isLastPage = currentPage === totalPages;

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
    <div className={cn(cls.paginationContainer, className)}>
      {moreThanFive && (
        <>
          <Button disabled={isLastPage} onClick={() => handlePageChange(1)}>
            {'<<'}
          </Button>
          <Button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>
            {'<'}
          </Button>
        </>
      )}
      {pages.map(page => (
        <Button
          key={page}
          onClick={() => handlePageChange(page)}
          disabled={currentPage === page}
          className={cn({ [cls.active]: page === currentPage })}>
          {page}
        </Button>
      ))}
      {moreThanFive && (
        <Input
          type="number"
          value={inputPage}
          onChange={(value: string) => {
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
          className={cls.paginationInput}
        />
      )}
      <Button
        disabled={isLastPage}
        className={cn({ [cls.active]: isLastPage })}
        onClick={() => handlePageChange(totalPages)}>
        {totalPages}
      </Button>
      {moreThanFive && (
        <Button disabled={isLastPage} onClick={() => handlePageChange(currentPage + 1)}>
          {'>'}
        </Button>
      )}
      <Select<ElPerPage>
        label="Кол-во элементов"
        options={elPerPageOptions}
        onChange={setElPerPage}
        value={elPerPage}
        removeEmpty
      />
    </div>
  );
};

export default Pagination;
