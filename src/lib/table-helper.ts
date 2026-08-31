export const getRowSerialNumber = (row: any, table: any) => {
    const { pageIndex, pageSize } = table.getState().pagination;
    return pageIndex * pageSize + row.index + 1;
};
