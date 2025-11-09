import React, { memo, useEffect, useState } from 'react'
import Table from '@/components/shared/table/Table';
import { FiEdit3, FiEye, FiMoreHorizontal, FiTrash2 } from 'react-icons/fi'
import Dropdown from '@/components/shared/Dropdown';
import SelectDropdown from '@/components/shared/SelectDropdown';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useChangeStatusByIdMutation, useDeleteCategoryMutation, useGetAllCategoriesQuery } from 'src/services/categoriesApi';
import { BsCartCheck } from 'react-icons/bs';
import { toast } from 'react-toastify';
import { useChangeCustomerStatusByIdMutation, useDeleteCustomerByAdminMutation, useGetAllCustomersQuery } from 'src/services/customerApi';

const actions = [
    { label: "ChangePassword", icon: <FiEdit3 />,value:"changepassword" },
    { label: "Edit", icon: <FiEdit3 />,value:"edit" },
    { label: "Delete", icon: <FiTrash2 />,value:"delete" },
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

const CustomersTable = () => {
    const { isLoading, data,refetch } = useGetAllCustomersQuery();
    const [changeCustomerStatusfn]=useChangeCustomerStatusByIdMutation()
    var {id}=useParams()
    var [deleteCustomerFn]=useDeleteCustomerByAdminMutation()
    //console.log("data",data)
    const location = useLocation()
        useEffect(() => {
        if (location.state?.refresh) {
            refetch();
        }
        }, [location.state]);

    const statusOptions = [
        { label: "Active", value: "1" },
        { label: "Deactive", value: "0" }
    ];

    
    const handleChangeStatus = async (customerId, selectedStatus) => {
        console.log(`Customer ID: ${customerId}, New Status:`, selectedStatus.value);
        try {
                await changeCustomerStatusfn({
                    id: customerId,
                    status: selectedStatus.value
                }).unwrap();
                refetch();
            }
            catch (error) {
                console.error('Error status updating to customer:', error?.data || error);
                alert('Failed to change the status of customer Please try again.');
            }
        // TODO: Trigger API call to update category status here

    };

    const customersTableData = data?.customer_details?.map((item) => {
   // const isActiveValue = Array.isArray(item.is_active?.data) ? item.is_active.data[0] : 0;

    return {
        id: item.customer_id,
        username: item.username,
        customername: {
            first_name: item.first_name,
            last_name: item.last_name
        },
        firstnameDisplay: item.first_name,
        lastnameDisplay: item.last_name,
        EmailId: item.email_id,
        mobile: item.mobile,
        location: item.location || '-', // default if location is missing
        status: {
            status: statusOptions,
            defaultSelect: statusOptions.find(option => option.value === String(item.is_active))
        }
    };
}) || [];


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
            accessorKey: 'username',
            header: () => 'User Name',
            cell: (info) => {
                return (
                    <Link to={`/customers/view/${info?.row?.original?.id}`} className="hstack gap-3">
                        <div>
                            <span className="text-truncate-1-line">{info?.row?.original?.username}</span>
                        </div>
                    </Link>
                );
            }
        },
        {
            accessorKey: 'firstnameDisplay',
            header: () => '',
            cell: () => null, 
            enableSorting: false,
            enableColumnFilter: false,
            meta: { hidden: true }, 
        },
        {
            accessorKey: 'lastnameDisplay',
            header: () => '',
            cell: () => null, 
            enableSorting: false,
            enableColumnFilter: false,
            meta: { hidden: true }, 
        },
        {
            accessorKey: 'customername',
            header: () => 'Customer Name',
            cell: (info) => {
                //console.log("data",info?.row?.original)
                return (
                    <>
                        <div>
                            <span className="text-truncate-1-line">{info?.row?.original?.customername.first_name}</span>
                        </div>
                        <div>
                            <span className="text-truncate-1-line">{info?.row?.original?.customername.last_name}</span>
                        </div>
                </>
                );
            }
        },
        {
            accessorKey: 'EmailId',
            header: () => 'Email',
        },
        {
            accessorKey: 'mobile',
            header: () => 'Mobile',
        },
        {
            accessorKey: 'location',
            header: () => 'Location',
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
                var customerName=row.original.username
                //console.log("original",row.original)
                    const handleAction =async (action, id) => {
                        if (action.value === "edit") {
                            window.location.href = `/customers/edit/${id}`;
                        } else if (action.value === "delete") {
                            if (window.confirm(`Are you sure you want to delete this customer is ${customerName}?`)) {
                               try{
                                 const response=await deleteCustomerFn(id).unwrap();
                                 if(response.status==="failed")
                                 {
                                    toast.error("You cannot delete.. ")
                                 }
                                 else{
                                    toast.success('Customer Deleted successfully...');
                                    refetch(); 
                                 }
                               }
                               catch (error) {
                                    console.error("Error during customer removed:", error);
                                }
                            }
                        } else if(action.value === "changepassword"){
                            window.location.href = `/customers/changepassword/${id}`;
                        }
                    };

                return (
                <div className="hstack gap-2 justify-content-end">
                    <Link to={`/customers/view/${id}`} className="avatar-text avatar-md">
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

export default CustomersTable;
