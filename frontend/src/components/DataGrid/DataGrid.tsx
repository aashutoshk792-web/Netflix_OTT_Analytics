import { forwardRef } from "react";

import type {
    DataGridColumn,
    DataGridProps,
} from "./DataGrid.types";

import {
    dataGridBaseClass,
    dataGridSectionStyles,
    dataGridStateStyles,
} from "./DataGrid.styles";

const DataGrid = forwardRef<
    HTMLDivElement,
    DataGridProps
>(
    (
        {
            columns,
            rows,
            loading = false,
            bordered = false,
            striped = false,
            hoverable = false,
            selectable = false,
            stickyHeader = false,
            virtualized = false,
            emptyText = "No data available",
            className = "",
            ...props
        },
        ref,
    ) => {
        const classes = [
            dataGridBaseClass,
            bordered
                ? dataGridStateStyles.bordered
                : "",
            striped
                ? dataGridStateStyles.striped
                : "",
            hoverable
                ? dataGridStateStyles.hoverable
                : "",
            selectable
                ? dataGridStateStyles.selectable
                : "",
            stickyHeader
                ? dataGridStateStyles.stickyHeader
                : "",
            virtualized
                ? dataGridStateStyles.virtualized
                : "",
            loading
                ? dataGridStateStyles.loading
                : "",
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <div
                ref={ref}
                className={classes}
                {...props}
            >
                <table className={dataGridSectionStyles.table}>
                    <thead className={dataGridSectionStyles.header}>
                        <tr className={dataGridSectionStyles.headerRow}>
                            {columns.map((column) => (
                                <th
                                    key={String(column.key)}
                                    className={dataGridSectionStyles.headerCell}
                                    style={{
                                        width: column.width,
                                        minWidth: column.minWidth,
                                        maxWidth: column.maxWidth,
                                        textAlign: column.align,
                                    }}
                                >
                                    {column.header}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className={dataGridSectionStyles.body}>
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={dataGridSectionStyles.empty}
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : rows.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={dataGridSectionStyles.empty}
                                >
                                    {emptyText}
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className={dataGridSectionStyles.row}
                                >
                                    {columns.map(
                                        (
                                            column: DataGridColumn,
                                        ) => {
                                            const value =
                                                (
                                                    row as Record<
                                                        string,
                                                        unknown
                                                    >
                                                )[
                                                    String(
                                                        column.key,
                                                    )
                                                ];

                                            return (
                                                <td
                                                    key={String(
                                                        column.key,
                                                    )}
                                                    className={
                                                        dataGridSectionStyles.cell
                                                    }
                                                    style={{
                                                        textAlign:
                                                            column.align,
                                                    }}
                                                >
                                                    {column.render
                                                        ? column.render(
                                                              value,
                                                              row,
                                                              rowIndex,
                                                          )
                                                        : String(
                                                              value ??
                                                                  "",
                                                          )}
                                                </td>
                                            );
                                        },
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        );
    },
);

DataGrid.displayName = "DataGrid";

export default DataGrid;