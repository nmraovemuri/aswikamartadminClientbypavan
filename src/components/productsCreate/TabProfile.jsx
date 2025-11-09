import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import { useAddCategoryDetailsMutation, useCategoryDetailsByIdQuery, useLazyGetAllCategoriesQuery, useUpdateCategoryDetailsMutation } from 'src/services/categoriesApi';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAddProductDetailsMutation, useGetAllProductBrandsQuery, useGetAllProductGstsQuery, useGetAllProductUnitsQuery, useGetProductDetailsByIdQuery, useLazyGetAllProductsQuery, useUpdateProductDetailsMutation } from 'src/services/productsApi';
import { useGetAllSubCategoriesForClientQuery } from 'src/services/subcategoriesApi';
import { useCheckCustomerEmailExistsMutation } from 'src/services/customerApi';

const TabProfile = () => {
    var {id,unitId}=useParams()
    const [selectedOption, setSelectedOption] = useState(null);
    const [unitStatusOption, setUnitStatusOption] = useState(null);
    const [addProductFn] = useAddProductDetailsMutation()
    var [getAllProductsFn]=useLazyGetAllProductsQuery()
    const navigate = useNavigate();
    var {isLoading:isProductLoading,data:productData}=useGetProductDetailsByIdQuery({id,unitId}, { skip: !id,skip: !unitId })
    var [updateProductFn]=useUpdateProductDetailsMutation()
    var {isLoading:isGstLoading,data:gstsData}=useGetAllProductGstsQuery()
     var {isLoading:isSubcatLoading,data:subcatData}=useGetAllSubCategoriesForClientQuery()
     var {isLoading:isunitLoading,data:unitsData}=useGetAllProductUnitsQuery()
    var {isLoading:isBrandsLoading,data:brandssData}=useGetAllProductBrandsQuery()
     const [unitErrors, setUnitErrors] = useState([]);
     
     const validateUnits = () => {
        const errors = unitsList.map((unit) => {
            const err = {};
            if (!unit.unitId) err.unitId = 'Unit is required';
            if (!unit.mrp) err.mrp = 'MRP is required';
            if (!unit.sale_price) err.sale_price = 'Sale price is required';
            if (!unit.pustatus) err.pustatus = 'Product Unit Status is required';
            if (!unit.stock_status) err.stock_status = 'Stock Status is required';
            // if (!(unit.featureImg instanceof File) && (!unit.featureImg || unit.featureImg.trim() === '')) {
            // err.featureImg = '200px Image is required';
            // }
            if (!(unit.featureImg1 instanceof File) && (!unit.featureImg1 || unit.featureImg1.trim() === '')) {
            err.featureImg1 = 'Image is required.Image must be 400px image.';
            }
            return err;
        });

        setUnitErrors(errors);
        return errors.every(err => Object.keys(err).length === 0);
        };

     const gstOptions = gstsData?.data?.map(cat => ({
                                label: cat.gst_slab,
                                value: cat.id
                            })) || [];
    const subcatOptions=subcatData?.data?.map(subcat => ({
                                label: subcat.sub_category_name,
                                value: subcat.id
                            })) || [];
    const unitsOptions=unitsData?.data?.map(unit => ({
                                label: unit.unit_value+" "+unit.unit_type,
                                value: unit.id
                            })) || [];

    const brandsOptions=brandssData?.data?.map(brand => ({
                                label: brand.brand_name,
                                value: brand.id
                            })) || [];
    const [unitsList, setUnitsList] = useState([
    {
        pustatus: '',
        unitId: '',
        mrp: '',
        sale_price: '',
        stock_status: '',
        featureImg1:'',
        showFields: false
    }
    ]);
    const addUnitBlock = () => {
        setUnitsList([
            ...unitsList,
            {
            featureImg1:'',
            pustatus: '',
            unitId: '',
            mrp: '',
            sale_price: '',
            stock_status: '',
            showFields: false
            }
        ]);
        };
    const handleUnitChange = (index, field, value) => {
        setUnitsList(prevUnits => {
            const updated = [...prevUnits];
            updated[index][field] = value;
            return updated;
        });
        setUnitErrors(prevErrors => {
            const updatedErrors = [...prevErrors];
            if (updatedErrors[index]) {
                updatedErrors[index][field] = '';
            }
            return updatedErrors;
        });
    };
    //console.log("data",data)
    const status = [
        { value: '1', label: 'Active', color: '#17c666' },
        { value: '0', label: 'Inactive', color: '#ffa21d' }
    ];

    const initialValues = {
        productName: id ? productData?.data?.[0].product_name || '' : '',
        productBrand: id ? productData?.data?.[0].product_brand || '' : '',
        descriptionFirst: id ? productData?.data?.[0].description_fst || '' : '',
        descriptionSecond: id ? productData?.data?.[0].description_snd || '' : '',
        subcat_id: id ? productData?.data?.[0].subcat_id || '' : '',
        gstId:id ? productData?.data?.[0].taxId || '' : '',
        status: id ? productData?.data?.[0].status || '' : '',
        units: id
                    ? productData?.data?.map(unit => ({
                        unitId: unit.unit_id || '',
                        mrp: unit.mrp || '',
                        sale_price: unit.sale_price || '',
                        stock_status: unit.stock_status || '',
                        pustatus: unit.pupstatus || '', // Note the key is `pupstatus` in your backend
                        featureImg1: unit.product_img_400 || ''
                    }))
                    : [
                        {
                        unitId: '',
                        mrp: '',
                        sale_price: '',
                        stock_status: '',
                        pustatus: '',
                        featureImg1: ''
                        }
                    ]
    };
    //console.log("initialValues",initialValues)

    const categoryform = useFormik({
        initialValues,
        enableReinitialize: true,
        validate: (values) => {
            const errors = {};
            if (!values.productName) errors.productName = "Product name is Required";
            if (!values.productBrand) errors.productBrand = "Product brand is Required";
            if (!values.descriptionFirst) errors.descriptionFirst = "First Discription is required";
            if (!values.descriptionSecond) errors.descriptionSecond = "Second Discription is required";
            if (!values.subcat_id) errors.subcat_id = "Sub category is required";
            if (!values.gstId) errors.gstId = "Gst Slab is required";
            if (!values.status) errors.status = "Product Status Required";
            return errors;
        },
        onSubmit: async (values) => {
            const unitsAreValid = validateUnits();
            if (!unitsAreValid) {
                toast.error('Please correct errors in product units');
                return;
            }
            //console.log("Submitted Values:", values);
            const formData = new FormData();
            formData.append('productName', values.productName);
            formData.append('productBrand', values.productBrand);
            formData.append('descriptionFirst', values.descriptionFirst);
            formData.append('descriptionSecond', values.descriptionSecond);
            formData.append('gstId', values.gstId);
            formData.append('subcat_id', values.subcat_id);
            formData.append('status', values.status);
            unitsList.forEach((unit, i) => {
                formData.append(`units[${i}][unitId]`, unit.unitId);
                formData.append(`units[${i}][mrp]`, unit.mrp);
                formData.append(`units[${i}][sale_price]`, unit.sale_price);
                formData.append(`units[${i}][stock_status]`, unit.stock_status);
                formData.append(`units[${i}][pustatus]`, unit.pustatus);
                // if (unit.featureImg instanceof File) {
                //     formData.append(`units[${i}][featureImg]`, unit.featureImg);
                // }else if (typeof unit.featureImg === 'string' && unit.featureImg.startsWith('http')) {
                //     formData.append(`units[${i}][featureImg_url]`, unit.featureImg);
                // }
                if (unit.featureImg1 instanceof File) {
                    formData.append(`units[${i}][featureImg1]`, unit.featureImg1);
                }else if (typeof unit.featureImg1 === 'string' && unit.featureImg1.startsWith('http')) {
                    formData.append(`units[${i}][featureImg1_url]`, unit.featureImg1);
                }
            });
            try {
                if(id)
                {
                    formData.append('id', id);
                    formData.append('unit_id', unitId);
                    await updateProductFn(formData).unwrap()
                    toast.success('Products Updated successfully...');
                }
                else{
                    const existing =await addProductFn(formData).unwrap();
                    if (existing.error) {
                        console.log(existing)
                        toast.error('Product with this name already exists.');
                        return;
                    }
                    toast.success('Products Added successfully...');
                }
                getAllProductsFn()
                navigate('/products/list');
            } catch (error) {
                 console.error('Error adding product:', error);
                const errorMsg = error?.data?.error || error?.message || `Failed to ${id ? "update" : "add"} product.`;
                toast.error(errorMsg);
                              
            }
        },
    });


    useEffect(() => {
        if (id && productData?.data?.length > 0) {
                // Map product units from API data to your form state
                const unitsFromData = productData.data.map(unit => ({
                pustatus: String(unit.pupstatus || ''),
                unitId: unit.unit_id || '',
                mrp: unit.mrp || '',
                sale_price: unit.sale_price || '',
                stock_status: unit.stock_status || '',
                featureImg1: unit.product_img_400 || '',
                showFields: false,
                }));

                setUnitsList(unitsFromData);
            }
        if (id && productData?.data?.[0]) {
            const selectedStatus = String(productData.data[0].status);
            const matchedOption = status.find(option => option.value === selectedStatus);
            
            if (matchedOption) {
            setSelectedOption(matchedOption);
            categoryform.setFieldValue('status', matchedOption.value);
            }
        }
    }, [productData, id]);
    //console.log("Selected option:", selectedOption);

    return (
        <div className="tab-pane fade show active" id="profileTab" role="tabpanel">
            <div className="card-body personal-info">
                <div className="mb-4 d-flex align-items-center justify-content-between">
                    <h5 className="fw-bold mb-0 me-4">
                        <span className="d-block mb-2">{id?"Edit":"Add"} Product:</span>
                        <span className="fs-12 fw-normal text-muted text-truncate-1-line">{id?"Edit":"Add a new"} product here</span>
                    </h5>
                </div>

                <form onSubmit={categoryform.handleSubmit}>

                    {/* product Name */}
                    <Input
                        icon='feather-package'
                        label="Product Name"
                        labelId="nameInput"
                        placeholder="Product Name"
                        {...categoryform.getFieldProps('productName')}
                    />
                    {categoryform.touched.productName && categoryform.errors.productName && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.productName}</div>
                        </div>
                    </div>
                    )}

                    {/* product Brand */}
                    <Input
                        icon='feather-package'
                        label="Product Brand"
                        labelId="nameInput"
                        placeholder="Product Brand"
                        {...categoryform.getFieldProps('productBrand')}
                    />
                    {categoryform.touched.productBrand && categoryform.errors.productBrand && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.productBrand}</div>
                        </div>
                    </div>
                    )}

                    {/* Product brands */}
                    {/* <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                             <label className="fw-semibold">Select Product Brands: </label>
                        </div>
                        <div className="col-lg-8">
                           <SelectDropdown
                                 options={brandsOptions}
                                selectedOption={brandsOptions.find(opt => opt.value === categoryform.values.productBrand)}
                                onSelectOption={(option) => {
                                    categoryform.setFieldValue('productBrand', option.value);
                                 }}
                             />
                            {categoryform.touched.productBrand && categoryform.errors.productBrand && (
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.productBrand}</div>
                             )}
                    
                        </div>
                    </div> */}

                    {/* Product Description */}
                    <TextArea
                        icon="feather-file-text"
                        label="Product First Description"
                        labelId="descriptionInput"
                        placeholder="Product First Description"
                        row="5"
                        {...categoryform.getFieldProps('descriptionFirst')}
                    />
                    {categoryform.touched.descriptionFirst && categoryform.errors.descriptionFirst && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.descriptionFirst}</div>
                        </div>
                    </div>
                    )}

                    <TextArea
                        icon="feather-file-text"
                        label="Product Second Description"
                        labelId="descriptionInput"
                        placeholder="Product Second Description"
                        row="5"
                        {...categoryform.getFieldProps('descriptionSecond')}
                    />
                    {categoryform.touched.descriptionSecond && categoryform.errors.descriptionSecond && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.descriptionSecond}</div>
                        </div>
                    </div>
                    )}

                    {/* Product subcategories */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                             <label className="fw-semibold">Select Sub Categories: </label>
                        </div>
                        <div className="col-lg-8">
                           <SelectDropdown
                                 options={subcatOptions}
                                selectedOption={subcatOptions.find(opt => opt.value === categoryform.values.subcat_id)}
                                onSelectOption={(option) => {
                                    categoryform.setFieldValue('subcat_id', option.value);
                                 }}
                             />
                            {categoryform.touched.subcat_id && categoryform.errors.subcat_id && (
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.subcat_id}</div>
                             )}
                    
                        </div>
                    </div>

                    {/* Product gsts */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                             <label className="fw-semibold">Select Gsts: </label>
                        </div>
                        <div className="col-lg-8">
                           <SelectDropdown
                                 options={gstOptions}
                                selectedOption={gstOptions.find(opt => opt.value === categoryform.values.gstId)}
                                onSelectOption={(option) => {
                                    categoryform.setFieldValue('gstId', option.value);
                                 }}
                             />
                            {categoryform.touched.gstId && categoryform.errors.gstId && (
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.gstId}</div>
                             )}
                    
                        </div>
                    </div>

                    {/* Status Dropdown */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Status: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={status}
                                selectedOption={selectedOption}
                                onSelectOption={(option) => {
                                    setSelectedOption(option);
                                    categoryform.setFieldValue('status', option.value);
                                }}
                                />
                            {categoryform.touched.status && categoryform.errors.status && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.status}</div>
                                )}
                        </div>
                    </div>

                    <h6 className="mb-3 fw-semibold">Product Units</h6>

                    {unitsList.map((unit, index) => (
                        // <div key={index}>
                        //         <code>{JSON.stringify(unit)}</code>
                        //     </div>
                    <div key={index} className="border rounded p-3 mb-4">
                    {/* {unit.showFields && ( */}
                    <>
                    {/* product Image 200px  Upload */}
                    {/* <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Product Image: </label>
                        </div>
                        <div className="col-lg-8">
                            <div className="mb-4 mb-md-0 d-flex gap-4 your-brand">
                                <label htmlFor={`img200-${index}`} className="wd-100 ht-100 position-relative overflow-hidden border border-gray-2 rounded">
                                    <img src={
                                                unit.featureImg
                                                    ? (unit.featureImg instanceof File
                                                        ? URL.createObjectURL(unit.featureImg)
                                                        : unit.featureImg)
                                                    : '/images/avatar/category.png'
                                            } className="upload-pic img-fluid rounded h-100 w-100" alt="" />
                                    <div className="position-absolute start-50 top-50 end-0 bottom-0 translate-middle h-100 w-100 hstack align-items-center justify-content-center c-pointer upload-button">
                                        <i aria-hidden="true" className='camera-icon'><FiCamera /></i>
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        id={`img200-${index}`}
                                        hidden
                                        onChange={(event) => {
                                           const file = event.currentTarget.files[0];
                                           if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
                                                toast.error('Only JPG and PNG images are allowed');
                                                return;
                                            }

                                            if (file.size > 2 * 1024 * 1024) {
                                                toast.error('Image must be under 2MB');
                                                return;
                                            }
                                            handleUnitChange(index, 'featureImg', file);
                                        }}
                                    />
                                </label>
                                    <div className="fs-11 text-gray-500 mt-2"># Upload your product image</div>
                                <div className="d-flex flex-column gap-1">
                                    <div className="fs-11 text-gray-500"># Avatar size 200x200</div>
                                    <div className="fs-11 text-gray-500"># Max upload size 2MB</div>
                                    <div className="fs-11 text-gray-500"># Allowed file types: png, jpg, jpeg</div>
                                    {unit.featureImg && (
                                        <div className="fs-11 text-primary mt-1">
                                            Selected File: <strong>{unit.featureImg?.name || unit.featureImg}</strong>
                                        </div>
                                    )}
                                    {unitErrors[index]?.featureImg && (
                                        <div className="text-danger fs-12 mt-1">{unitErrors[index].featureImg}</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div> */}
                    {/* product Image 400px  Upload */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Product Image: </label>
                        </div>
                        <div className="col-lg-8">
                            <div className="mb-4 mb-md-0 d-flex gap-4 your-brand">
                                <label htmlFor={`img400-${index}`} className="wd-100 ht-100 position-relative overflow-hidden border border-gray-2 rounded">
                                    <img src={
                                                unit.featureImg1
                                                    ? (unit.featureImg1 instanceof File
                                                        ? URL.createObjectURL(unit.featureImg1)
                                                        : unit.featureImg1)
                                                    : '/images/avatar/category.png'
                                            } className="upload-pic img-fluid rounded h-100 w-100" alt="" />
                                    <div className="position-absolute start-50 top-50 end-0 bottom-0 translate-middle h-100 w-100 hstack align-items-center justify-content-center c-pointer upload-button">
                                        <i aria-hidden="true" className='camera-icon'><FiCamera /></i>
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        id={`img400-${index}`}
                                        hidden
                                        onChange={(event) => {
                                           const file = event.currentTarget.files[0];
                                           if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
                                                toast.error('Only JPG and PNG images are allowed');
                                                return;
                                            }

                                            // if (file.size > 4 * 1024 * 1024) {
                                            //     toast.error('Image must be 4MB');
                                            //     return;
                                            // }
                                            handleUnitChange(index, 'featureImg1', file);
                                        }}
                                    />
                                </label>
                                    
                                <div className="d-flex flex-column gap-1">
                                    {/* <div className="fs-11 text-gray-500"># Avatar size 400x400</div>
                                    <div className="fs-11 text-gray-500"># Max upload size 4MB</div> */}
                                    <div className="fs-11 text-gray-500 mt-2"># Upload your product image</div>
                                    <div className="fs-11 text-gray-500"># Allowed file types: png, jpg, jpeg</div>
                                    {unit.featureImg1 && (
                                        <div className="fs-11 text-primary mt-1">
                                            Selected File: <strong>{unit.featureImg1?.name }</strong>
                                        </div>
                                    )}
                                    {unitErrors[index]?.featureImg1 && (
                                        <div className="text-danger fs-12 mt-1">{unitErrors[index].featureImg1}</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Units */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                             <label className="fw-semibold">Select Units: </label>
                        </div>
                        <div className="col-lg-8">
                           <SelectDropdown
                                 options={unitsOptions}
                                selectedOption={unitsOptions.find(opt => String(opt.value) === String(unit.unitId))}
                                onSelectOption={(option) => {
                                    handleUnitChange(index, 'unitId', option.value);
                                    //categoryform.setFieldValue('unitId', option.value);
                                 }}
                             />
                            {unitErrors[index]?.unitId && (
                            <div className="text-danger fs-12 mt-1">{unitErrors[index].unitId}</div>
                             )}
                    
                        </div>
                    </div>

                    <Input
                        icon='feather-package'
                        label="MRP"
                        labelId="nameInput"
                        placeholder="MRP"
                        value={unit.mrp}
                        onChange={(e) => handleUnitChange(index, 'mrp', e.target.value)}
                    />     
                    {unitErrors[index]?.mrp && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{unitErrors[index].mrp}</div>
                        </div>
                    </div>
                    )}   

                    <Input
                        icon='feather-package'
                        label="Sale Price"
                        labelId="nameInput"
                        placeholder="Sale Price"
                        value={unit.sale_price}
                        onChange={(e) => handleUnitChange(index, 'sale_price', e.target.value)}
                        //{...categoryform.getFieldProps('sale_price')}
                    />     
                    {unitErrors[index]?.sale_price && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{unitErrors[index].sale_price}</div>
                        </div>
                    </div>
                    )}    

                    <Input
                        icon='feather-package'
                        label="Stock Status"
                        labelId="nameInput"
                        placeholder="Stock Status"
                        value={unit.stock_status}
                        onChange={(e) => handleUnitChange(index, 'stock_status', e.target.value)}
                        //{...categoryform.getFieldProps('stock_status')}
                    />     
                    {unitErrors[index]?.stock_status && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{unitErrors[index].stock_status}</div>
                        </div>
                    </div>
                    )} 

                    {/* product unit Status Dropdown */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Product Unit Status: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={status}
                                selectedOption={status.find(opt => opt.value === unit.pustatus)}
                                onSelectOption={(option) => {
                                    setUnitStatusOption(option);
                                    handleUnitChange(index, 'pustatus', option.value);
                                }}
                                />
                            {unitErrors[index]?.pustatus && (
                                        <div className="text-danger fs-12 mt-1">{unitErrors[index].pustatus}</div>
                                )}
                        </div>
                    </div>
                    </>
                    {/* )} */}
                </div>
                ))}
                {!id && 
                <div className="mb-4">
                    <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={addUnitBlock}
                    >
                        + Add Unit
                    </button>
                    </div>
                }
                    {/* Submit Button */}
                    <div className="row mt-3">
                        <div className="col-lg-8 offset-lg-4">
                            <button className="btn btn-primary text-dark" type="submit">
                                {id?"Update":"Add"} Product
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TabProfile;
