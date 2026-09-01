"use client";

import { useMemo, useState } from "react";
import { DataTable } from "@/components/shared/table";
import { getRowSerialNumber } from "@/lib/table-helper";
import { businessTypeQueries } from "@/services/queries";
import { IBusinessType } from "@/types/response";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef, PaginationState, VisibilityState } from "@tanstack/react-table";
import { format, parseISO } from "date-fns";
import BusinessTypeTableAction from "./table-action";

export default function BusinessTypeTable() {
    const [globalFilter, setGlobalFilter] = useState("");

    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
        updatedAt: false,
    });

    const [{ pageIndex, pageSize }] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    });

    const fetchDataOptions = useMemo(() => {
        const params: any = {
            page: pageIndex + 1,
            size: pageSize,
        };

        if (globalFilter) params.searchLike = globalFilter.trim();

        return params;
    }, [pageIndex, pageSize, globalFilter]);

    const { data, isLoading } = useQuery(
        businessTypeQueries.getBusinessTypes(fetchDataOptions)
    );

    const columns = useMemo<ColumnDef<IBusinessType>[]>(
        () => [
            {
                accessorKey: "id",
                header: "#",
                cell: ({ row, table }) => (
                    <span className="text-[13px] text-black">
                        {getRowSerialNumber(row, table)}
                    </span>
                ),
                enableHiding: false,
            },
            {
                header: "Name",
                accessorKey: "type",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "Description",
                accessorKey: "description",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "Date Created",
                accessorKey: "createdAt",
                cell: ({ getValue }) => {
                    const dateStr = getValue<string>();
                    if (!dateStr) return "—";
                    const date = parseISO(dateStr);

                    return (
                        <div className="flex flex-col">
                            <span className="font-medium">
                                {format(date, "dd MMM yyyy")}
                            </span>
                            <span className="text-muted-foreground text-xs">
                                {format(date, "hh:mm:ss aa")}
                            </span>
                        </div>
                    );
                },
            },
            {
                header: "Date Updated",
                accessorKey: "updatedAt",
                cell: ({ getValue }) => {
                    const dateStr = getValue<string>();
                    if (!dateStr) return "—";
                    const date = parseISO(dateStr);

                    return (
                        <div className="flex flex-col">
                            <span className="font-medium">
                                {format(date, "dd MMM yyyy")}
                            </span>
                            <span className="text-muted-foreground text-xs">
                                {format(date, "hh:mm:ss aa")}
                            </span>
                        </div>
                    );
                },
            },
            {
                header: "Action",
                id: "action",
                cell: ({ row }) => {
                    return <BusinessTypeTableAction data={row?.original} />;
                },
            },
        ],
        []
    );

    const isEmpty = !isLoading && (!data?.length || data?.length === 0);

    return (
        <div className="my-10">
            <DataTable
                columns={columns}
                data={data || []}
                totalRecords={data?.length ?? 0}
                globalFilter={globalFilter}
                columnVisibility={columnVisibility}
                setColumnVisibility={setColumnVisibility}
                tableHeight="700px"
                pageSizeOptions={[10, 20, 50, 100]}
                pageSize={10}
                enableVirtualization={false}
                remote={false}
            >
                <div className="min-w-full overflow-auto">
                    <DataTable.Header>
                        <DataTable.Search
                            placeholder="Search by First name, Last name, Business name ..."
                            value={globalFilter?.trim() ?? ""}
                            onChange={(value) => setGlobalFilter(String(value))}
                            debounce={1000}
                            wrapperClassName="w-3/4 xl:w-1/3"
                        />
                        <section className="flex items-center gap-3">
                            <DataTable.ColumnFilter />
                        </section>
                    </DataTable.Header>
                    {isLoading ? (
                        <DataTable.Skeleton />
                    ) : !isEmpty ? (
                        <>
                            <DataTable.Content />
                            <DataTable.Footer>
                                <DataTable.Pagination />
                            </DataTable.Footer>
                        </>
                    ) : (
                        <DataTable.Empty tableName="customer" />
                    )}
                </div>
            </DataTable>
        </div>
    );
}
