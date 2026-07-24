import { forwardRef } from "react";

import type {
    TableColumn,
    TableProps,
} from "./Table.types";

import {
    tableBaseClass,
    tableSectionStyles,
    tableStateStyles,
} from "./Table.styles";

const Table = forwardRef<
    HTMLTableElement,
    TableProps
>(
    (
        {
            columns,
            data,
            loading = false,
            bordered = false,
            striped = false,
            hoverable = false,
            stickyHeader = false,
            emptyText = "No data available",
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            tableBaseClass,
            bordered ? tableStateStyles.bordered : "",
            striped ? tableStateStyles.striped : "",
            hoverable ? tableStateStyles.hoverable : "",
            stickyHeader ? tableStateStyles.stickyHeader : "",
            loading ? tableStateStyles.loading : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div className={tableSectionStyles.wrapper}>
                <table
                    ref={ref}
                    className={classes}
                    {...props}
                >
                    <thead className={tableSectionStyles.header}>
                        <tr className={tableSectionStyles.headerRow}>
                            {columns.map((column) => (
                                <th
                                    key={String(column.key)}
                                    className={tableSectionStyles.headerCell}
                                    style={{
                                        width: column.width,
                                        textAlign: column.align,
                                    }}
                                >
                                    {column.title}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className={tableSectionStyles.body}>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={tableSectionStyles.empty}
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={tableSectionStyles.empty}
                                >
                                    {emptyText}
                                </td>
                            </tr>
                        ) : (
                            data.map((record, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className={tableSectionStyles.row}
                                >
                                    {columns.map((column: TableColumn) => {
                                        const value = (record as Record<string, unknown>)[
                                            String(column.key)
                                        ];

                                        return (
                                            <td
                                                key={String(column.key)}
                                                className={tableSectionStyles.cell}
                                                style={{
                                                    textAlign: column.align,
                                                }}
                                            >
                                                {column.render
                                                    ? column.render(
                                                          value,
                                                          record,
                                                          rowIndex,
                                                      )
                                                    : String(value ?? "")}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        );
    },
);

Table.displayName = "Table";

export default Table;