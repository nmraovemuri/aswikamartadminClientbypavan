import React, { memo, useEffect, useState } from 'react'
import Table from '@/components/shared/table/Table';
import { FiEdit3, FiEye, FiMoreHorizontal, FiTrash2 } from 'react-icons/fi'
import Dropdown from '@/components/shared/Dropdown';
import SelectDropdown from '@/components/shared/SelectDropdown';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useChangeStatusByIdMutation, useDeleteCategoryMutation, useGetAllCategoriesQuery } from 'src/services/categoriesApi';
import { BsCartCheck } from 'react-icons/bs';
import { toast } from 'react-toastify';
import { useDeleteProductUnitDetailsMutation, useGetAllProductsQuery, useUpdateProductStatusMutation } from 'src/services/productsApi';

const actions = [
    { label: "Edit", icon: <FiEdit3 />,value:"edit" },
    { label: "Delete", icon: <FiTrash2 />,value:"delete" },
];

const TableCell = memo(({ options, defaultSelect, rowId, unitId, onStatusChange }) => {
    const [selectedOption, setSelectedOption] = useState(defaultSelect);
    useEffect(() => {
        setSelectedOption(defaultSelect);
    }, [defaultSelect]);
    
    const handleSelectChange = (option) => {
        setSelectedOption(option);
        if (onStatusChange) {
            onStatusChange(rowId, option,unitId);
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

const ProductsTable = () => {
    const [pageIndex, setPageIndex] = useState(3);
    const { isLoading, data,refetch } = useGetAllProductsQuery()
    const [changeProductStatusfn]=useUpdateProductStatusMutation()
    var {id}=useParams()
    var [deleteProductUnitFn]=useDeleteProductUnitDetailsMutation()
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

    
    const handleChangeStatus = async (productId, selectedStatus,unitId) => {
      //  console.log(`Product ID: ${productId}, Unit ID: ${unitId}, New Status:`, selectedStatus.value); 
        try {
                await changeProductStatusfn({
                    id: productId,
                    status: selectedStatus.value,
                    unitId: unitId
                }).unwrap();
                toast.success('Product Status Updated successfully...');
                refetch();
            }
            catch (error) {
               // console.error('Error adding to product:', error?.data || error);
                alert('Failed to change the status of product Please try again.');
                toast.success('Product Status Updated successfully...');
            }
        // TODO: Trigger API call to update category status here

    };

    const customersTableData = data?.data?.map((item) => ({
        id: item.product_id,
        unit_id: item.unit_id,
        productname: {
            name: item.product_name,
            img: item.product_img_200
        },
        productDisplay:item.product_name,
        product_brand: item.product_brand,
        unit_value: item.unit_value+" "+item.unit_type,
        sale_price: "₹"+item.sale_price,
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
            accessorKey: 'productname',
            header: () => 'Product Name',
            cell: (info) => {
                const roles = info.getValue();
              //  console.log("id",info?.row?.original)
                return (
                    <Link to={`/products/view/${info?.row?.original?.id}/${info?.row?.original?.unit_id}`} className="hstack gap-3">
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
            accessorKey: 'productDisplay',
            header: () => '',
            cell: () => null, 
            enableSorting: false,
            enableColumnFilter: false,
            meta: { hidden: true }, 
        },
        {
            accessorKey: 'product_brand',
            header: () => 'Product Brand',
        },
        {
            accessorKey: 'unit_value',
            header: () => 'Unit Value',
        },
        {
            accessorKey: 'sale_price',
            header: () => 'Sale Price',
        },
        {
            accessorKey: 'status',
            header: () => 'Status',
            cell: ({ row }) => (
                <TableCell
                    options={row.original.status.status}
                    defaultSelect={row.original.status.defaultSelect}
                    rowId={row.original.id}
                    unitId={row.original.unit_id}
                    onStatusChange={handleChangeStatus}
                />
            )
        },
        {
            accessorKey: 'actions',
            header: () => "Actions",
            cell: ({row}) => {
                 const id = row.original.id;
                 var productName=row.original.productname.name
               
                    const handleAction =async (action, id) => {
                        if (action.value === "edit") {
                            window.location.href = `/products/edit/${id}/${row.original.unit_id}`;
                        } else if (action.value === "delete") {
                            if (window.confirm(`Are you sure you want to delete this product is ${productName}?`)) {
                               try{
                               // console.log("id",id)
                                var unitId=row.original.unit_id
                                console.log("unit id",unitId)
                                 const response=await deleteProductUnitFn({id,unitId}).unwrap();
                                 if(response.status==="failed")
                                 {
                                    toast.error("You cannot delete..")
                                 }
                                 else{
                                    toast.success('Product Deleted successfully...');
                                    refetch(); 
                                 }
                               }
                               catch (error) {
                                    console.error("Error during Product removed:", error);
                                }
                            }
                        }
                    };

                return (
                <div className="hstack gap-2 justify-content-end">
                    <Link to={`/products/view/${id}/${row.original.unit_id}`} className="avatar-text avatar-md">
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

export default ProductsTable;
