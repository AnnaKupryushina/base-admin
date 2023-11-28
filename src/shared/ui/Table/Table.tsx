import { DragDropContext, Droppable } from 'react-beautiful-dnd';
import { useTable, useSortBy } from 'react-table';

interface Column {
    Header: string;
    accessor: string;
}

interface Row {
    [key: string]: string | number;
}

interface TableProps {
    columns: Column[];
    data: Row[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => {
    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        rows,
        prepareRow,
    } = useTable(
        {
            columns,
            data,
        },
        useSortBy
    );

    return (
        <DragDropContext onDragEnd={() => {console.log('drag-drop event occur')}}>
        <table {...getTableProps()}>
            
            <thead>
            <Droppable droppableId='ROOT' type='group'>
               {(provided) => (

                <div>
 {headerGroups.map((headerGroup) => (
                    <tr {...headerGroup.getHeaderGroupProps()}>
                        {headerGroup.headers.map((column: any) => (
                            <th {...column.getHeaderProps(column.getSortByToggleProps())}>
                                {column.render('Header')}
                                <span>
                                    {column.isSorted ? (column.isSortedDesc ? ' 🔽' : ' 🔼') : ''}
                                </span>
                            </th>
                        ))}
                    </tr>
                ))}
                </div>
               )}
                   </Droppable>
            </thead>
         
            <tbody {...getTableBodyProps()}>
                {rows.map((row, i) => {
                    prepareRow(row);
                    return (
                        <tr {...row.getRowProps()}>
                            {row.cells.map((cell) => {
                                return <td {...cell.getCellProps()}>{cell.render('Cell')}</td>;
                            })}
                        </tr>
                    );
                })}
            </tbody>
        </table>
        </DragDropContext>
              );
};

export default Table;
