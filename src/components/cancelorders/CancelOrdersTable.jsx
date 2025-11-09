import React, { memo, useEffect, useState } from 'react'
import Table from '@/components/shared/table/Table';
import { FiEdit3, FiEye, FiMoreHorizontal, FiTrash2 } from 'react-icons/fi'
import Dropdown from '@/components/shared/Dropdown';
import SelectDropdown from '@/components/shared/SelectDropdown';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useChangeStatusByIdMutation, useDeleteCategoryMutation, useGetAllCategoriesQuery } from 'src/services/categoriesApi';
import { BsCartCheck } from 'react-icons/bs';
import { toast } from 'react-toastify';
import { useChangeStatusNewordersMutation, useGetAllCancelordersQuery, useGetAllClosedordersQuery, useGetAllNewordersQuery } from 'src/services/ordersApi';

const actions = [
    { label: "Invoice", icon: <FiEye />,value:"invoice" }
];
const TableCell = memo(({ options, defaultSelect, rowId, onStatusChange }) => {
    const [selectedOption, setSelectedOption] = useState(defaultSelect);
    useEffect(() => {
        setSelectedOption(defaultSelect);
    }, [defaultSelect]);
    const handleSelectChange = (option) => {
        setSelectedOption(option);
        if (onStatusChange) {
            onStatusChange(rowId, option);
        }
    };

    return (
        <SelectDropdown
            options={options}
            defaultSelect={selectedOption}
            selectedOption={selectedOption}
            onSelectOption={handleSelectChange}
        />
    );
});

const CancelOrdersTable = () => {
    const { isLoading, data,refetch } = useGetAllCancelordersQuery();
    const [changeNewOrderStatusfn]=useChangeStatusNewordersMutation()
    var {id}=useParams()
   // var [deleteCatFn]=useDeleteCategoryMutation()
    const location = useLocation()
        useEffect(() => {
        if (location.state?.refresh) {
            refetch();
        }
        }, [location.state]);

    const statusOptions = [
        { label: "Submitted", value: "submitted" },
        { label: "Processing", value: "processing" },
        { label: "Closed", value: "closed" },
        { label: "Canceled", value: "canceled" }
    ];

    
    const handleChangeStatus = async (orderId, selectedStatus) => {
       // console.log(`Order ID: ${orderId}, New Status:`, selectedStatus.value);
        try {
                await changeNewOrderStatusfn({
                    order_id: orderId,
                    new_status: selectedStatus.value
                }).unwrap();
                toast.success("Status Changed successfully...")
                refetch();
            }
            catch (error) {
                console.error('Error adding to new orders:', error?.data || error);
                alert('Failed to change the status of New Orders Please try again.');
            }
        // TODO: Trigger API call to update category status here

    };

    const customersTableData = data?.ordersList?.map((item) => ({
        id: item.order_id,
        name:item.first_name,
        mobile: item.mobile,
        itemsCount: item.total_items,
        itemsAmount: item.total_amount,
        date: item.created_date,
        status: {
            status: statusOptions,
            defaultSelect: statusOptions.find(option => option.value === String(item.status))
        }
    })) || [];

    const columns = [
        {
            accessorKey: 'id',
            header: ({ table }) => {
                const checkboxRef = React.useRef(null);

                useEffect(() => {
                    if (checkboxRef.current) {
                        checkboxRef.current.indeterminate = table.getIsSomeRowsSelected();
                    }
                }, [table.getIsSomeRowsSelected()]);

                return (
                    <input
                        type="checkbox"
                        className="custom-table-checkbox"
                        ref={checkboxRef}
                        checked={table.getIsAllRowsSelected()}
                        onChange={table.getToggleAllRowsSelectedHandler()}
                    />
                );
            },
            cell: ({ row }) => (
                <input
                    type="checkbox"
                    className="custom-table-checkbox"
                    checked={row.getIsSelected()}
                    disabled={!row.getCanSelect()}
                    onChange={row.getToggleSelectedHandler()}
                />
            ),
            meta: {
                headerClassName: 'width-30',
            },
        },
        {
            accessorKey: 'name',
            header: () => 'Customer Name',
        },
        {
            accessorKey: 'mobile',
            header: () => 'Mobile',
        },
         {
            accessorKey: 'itemsCount',
            header: () => 'Items Count',
        },
        {
            accessorKey: 'itemsAmount',
            header: () => 'Items Amount',
        },
        {
            accessorKey: 'date',
            header: () => 'Date',
        },
        {
            accessorKey: 'status',
            header: () => 'Status',
            cell: ({ row }) => (
                <TableCell
                    options={row.original.status.status}
                    defaultSelect={row.original.status.defaultSelect}
                    rowId={row.original.id}
                    onStatusChange={handleChangeStatus}
                />
            )
        },
        {
            accessorKey: 'actions',
            header: () => "Actions",
            cell: ({row}) => {
                 const id = row.original.id;
                // var catName=row.original.categoryname
                        const handleAction =async (action, id) => {
                            if (action.value === "invoice") {
                                window.location.href = `/canceledorders/orderinvoice/${id}`;
                            } 
                        };

                return (
                <div className="hstack gap-2 justify-content-end">
                    <Link to={`/canceldorders/view/${id}`} className="avatar-text avatar-md">
                    <FiEye />
                    </Link>

                    <Dropdown
                    dropdownItems={actions}
                    triggerClass="avatar-md"
                    triggerPosition={"0,21"}
                    triggerIcon={<FiMoreHorizontal />}
                    onClick={(action) => handleAction(action, id)}
                    />
                </div>
                );
            },
            meta: {
                headerClassName: 'text-end'
            }
        },
    ];

    return (
        <div>
            <Table data={customersTableData} columns={columns} />
        </div>
    );
};

export default CancelOrdersTable;
