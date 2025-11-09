import React from 'react';

const TablePagination = ({ table }) => {
    const {
        getState,
        getPageCount,
        previousPage,
        nextPage,
        getCanPreviousPage,
        getCanNextPage,
        getFilteredRowModel
    } = table;

    const { pageIndex, pageSize } = getState().pagination;
    const totalRows = getFilteredRowModel().rows.length;

    const from = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
    const to = Math.min((pageIndex + 1) * pageSize, totalRows);

    return (
        <div className="row gy-2">
            <div className="col-sm-12 col-md-5 p-0">
                <div
                    className="dataTables_info text-lg-start text-center"
                    role="status"
                    aria-live="polite"
                >
                    Showing {from} to {to} of {totalRows} entries
                </div>
            </div>
            <div className="col-sm-12 col-md-7 p-0">
                <div className="dataTables_paginate paging_simple_numbers">
                    <ul className="pagination mb-0 justify-content-md-end justify-content-center">
                        <li className={`paginate_button page-item previous ${!getCanPreviousPage() ? 'disabled' : ''}`}>
                            <button
                                className="page-link"
                                onClick={previousPage}
                                disabled={!getCanPreviousPage()}
                            >
                                Previous
                            </button>
                        </li>

                        <li className="paginate_button page-item active">
                            <span className="page-link">
                                Page {pageIndex + 1} of {getPageCount()}
                            </span>
                        </li>

                        <li className={`paginate_button page-item next ${!getCanNextPage() ? 'disabled' : ''}`}>
                            <button
                                className="page-link"
                                onClick={nextPage}
                                disabled={!getCanNextPage()}
                            >
                                Next
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default TablePagination;
