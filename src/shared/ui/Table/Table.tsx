import React from 'react';
import { useTable, useSortBy, type Column, UseTableHooks } from 'react-table';

import { useDragDrop } from 'shared/lib/hooks/useDragDrop';
import { Draggable } from 'shared/ui/Draggable/Draggable';

import cls from './Table.module.scss';

interface Row extends Record<string, string | number> {
  id: string;
}

interface TableProps {
  tableColumns: Column[];
  data: Row[];
}

const Table: React.FC<TableProps> = ({ tableColumns, data }) => {
  const draggableRows = useDragDrop(data);
  const draggableColumns = useDragDrop(tableColumns);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows: tableRows,
    prepareRow,
  } = useTable(
    {
      columns: draggableColumns.items,
      data: draggableRows.items,
    },
    useSortBy,
  );

  return (
    <table className={cls.table} {...getTableProps()}>
      <thead>
        {headerGroups.map(headerGroup => (
          <tr key={headerGroup.id} {...headerGroup.getHeaderGroupProps()}>
            {headerGroup.headers.map((column: any, columnIndex: number) => (
              <Draggable
                tag="th"
                key={column.id}
                index={columnIndex}
                className={cls.th}
                {...column.getHeaderProps(column.getSortByToggleProps())}
                {...draggableColumns}>
                <>
                  {column.render('Header')}
                  <span>{column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}</span>
                </>
              </Draggable>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...getTableBodyProps()}>
        {tableRows.map((row, rowIndex) => {
          prepareRow(row);

          return (
            <Draggable
              tag="tr"
              key={row.id}
              index={rowIndex}
              className={cls.tr}
              {...row.getRowProps()}
              {...draggableRows}>
              <>
                {row.cells.map(cell => (
                  <td key={cell.column.id} {...cell.getCellProps()} className={cls.td}>
                    {cell.render('Cell')}
                  </td>
                ))}
              </>
            </Draggable>
          );
        })}
      </tbody>
    </table>
  );
};

export default Table;
