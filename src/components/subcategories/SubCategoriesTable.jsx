import React, { memo, useEffect, useState } from 'react'
import Table from '@/components/shared/table/Table';
import { FiEdit3, FiEye, FiMoreHorizontal, FiTrash2 } from 'react-icons/fi'
import Dropdown from '@/components/shared/Dropdown';
import SelectDropdown from '@/components/shared/SelectDropdown';
import { Link, useLocation, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useChangeSubcategoryStatusByIdMutation, useDeleteSubCategoryMutation, useGetAllSubCategoriesQuery } from 'src/services/subcategoriesApi';

const actions = [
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

const SubCategoriesTable = () => {
    const { isLoading, data,refetch } = useGetAllSubCategoriesQuery()
    const [changeCatStatusfn]=useChangeSubcategoryStatusByIdMutation()
    var {id}=useParams()
    var [deleteSubCatFn]=useDeleteSubCategoryMutation()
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

    
    const handleChangeStatus = async (subcategoryId, selectedStatus) => {
       // console.log(`Category ID: ${subcategoryId}, New Status:`, selectedStatus.value);
        try {
                await changeCatStatusfn({
                    id: subcategoryId,
                    status: selectedStatus.value
                }).unwrap();
                refetch();
            }
            catch (error) {
                console.error('Error adding to cart:', error?.data || error);
                alert('Failed to change the status of category Please try again.');
            }
        // TODO: Trigger API call to update category status here

    };

    const customersTableData = data?.data?.map((item) => ({
        id: item.id,
        subcategoryDisplay: {
            name: item.sub_category_name,
            img: item.sc_img_home
        },
        subcategoryname:item.sub_category_name,
        categoryname: item.category_name,
        //productsCount: item.productcount,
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
            accessorKey: 'subcategoryDisplay',
            header: () => 'SubCategory Name',
            cell: (info) => {
                const roles = info.getValue();
                return (
                    <Link to={`/subcategories/view/${info?.row?.original?.id}`} className="hstack gap-3">
                        {
                            roles?.img ?
                                <div className="avatar-image avatar-md">
                                    <img src={roles?.img} alt="" className="img-fluid" />
                                </div>
                                :
                                <div className="text-white avatar-text user-avatar-text avatar-md">
                                    {roles?.name.substring(0, 1)}
                                </div>
                        }
                        <div>
                            <span className="text-truncate-1-line">{roles?.name}</span>
                        </div>
                    </Link>
                );
            }
        },
        {
            accessorKey: 'subcategoryname',
            header: () => '',
            cell: () => null, 
            enableSorting: false,
            enableColumnFilter: false,
            meta: { hidden: true }, 
        },
        {
            accessorKey: 'categoryname',
            header: () => 'Category Name',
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
                 var subcatName=row.original.subcategoryname
                 // console.log("originak",row.original.subcategoryname)
                    const handleAction =async (action, id) => {
                        if (action.value === "edit") {
                            window.location.href = `/subcategories/edit/${id}`;
                        } else if (action.value === "delete") {
                            if (window.confirm(`Are you sure you want to delete this subcategory is ${subcatName}?`)) {
                               try{
                                 const response=await deleteSubCatFn(id).unwrap();
                                 if (response.status === "failed") {
                                    toast.error("You Cannot delete.. this is parent row for products,first delete related products");
                                } else {
                                    toast.success('SubCategory Deleted successfully...');
                                    refetch();
                                }
                               }
                               catch (error) {
                                    console.error("Error during subcategory removed:", error);
                                }
                            }
                        }
                    };

                return (
                <div className="hstack gap-2 justify-content-end">
                    <Link to={`/subcategories/view/${id}`} className="avatar-text avatar-md">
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
            <Table data={customersTableData} columns={columns} enablePagination={true}/>
        </div>
    );
};

export default SubCategoriesTable;
