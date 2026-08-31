"use client";

import React, { useMemo, useState } from "react";
import { DataTable } from "@/components/shared/table";
import { getRowSerialNumber } from "@/lib/table-helper";
import { userQueries } from "@/services/queries";
import { IUser } from "@/types/response";
import { useQuery } from "@tanstack/react-query";
import { ColumnDef, PaginationState, VisibilityState } from "@tanstack/react-table";
import { startCase } from "lodash-es";
import UserTableAction from "./user-table-action";

export default function UserTable() {
    const [globalFilter, setGlobalFilter] = useState("");
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
        address: false,
        state: false,
        country: false,
    });
    const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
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

    const { data, isLoading } = useQuery(userQueries.getUsers(fetchDataOptions));

    const columns = useMemo<ColumnDef<IUser>[]>(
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
                header: "Phone Number",
                accessorKey: "phone",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "First Name",
                accessorKey: "firstName",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "Last Name",
                accessorKey: "lastName",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "User ID",
                accessorKey: "userId5",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "Email Address",
                accessorKey: "email",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return value || "---";
                },
            },
            {
                header: "User Type",
                accessorKey: "userType",
                cell: ({ getValue }) => {
                    const value = getValue<string>();
                    return startCase(value) || "---";
                },
            },
            {
                header: "Action",
                id: "action",
                cell: ({ row }) => {
                    return <UserTableAction data={row?.original} />;
                },
            },
        ],
        []
    );

    const pagination = useMemo(() => {
        return {
            pageIndex,
            pageSize,
        };
    }, [pageIndex, pageSize]);

    const isEmpty = !isLoading && (!data?.content || data.content.length === 0);

    return (
        <div className="my-10">
            <DataTable
                columns={columns}
                data={data?.content || []}
                pageSizeOptions={[10, 50, 100, 500]}
                totalRecords={data?.totalElements ?? 0}
                globalFilter={globalFilter}
                setPagination={setPagination}
                pagination={pagination}
                pageCount={data?.totalPages ?? 0}
                columnVisibility={columnVisibility}
                setColumnVisibility={setColumnVisibility}
                tableHeight="700px"
                enableVirtualization={false}
                remote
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
