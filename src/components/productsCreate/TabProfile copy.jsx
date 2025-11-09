import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import { useAddCategoryDetailsMutation, useCategoryDetailsByIdQuery, useLazyGetAllCategoriesQuery, useUpdateCategoryDetailsMutation } from 'src/services/categoriesApi';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useGetAllProductGstsQuery, useGetAllProductUnitsQuery } from 'src/services/productsApi';
import { useGetAllSubCategoriesForClientQuery } from 'src/services/subcategoriesApi';

const TabProfile = () => {
    var {id}=useParams()
    const [selectedOption, setSelectedOption] = useState(null);
    const [unitStatusOption, setUnitStatusOption] = useState(null);
    const [addCategoryFn] = useAddCategoryDetailsMutation();
    var [getAllCatFn]=useLazyGetAllCategoriesQuery()
    const navigate = useNavigate();
    var {isLoading,data}=useCategoryDetailsByIdQuery(id, { skip: !id })
    var [updateCategoryFn]=useUpdateCategoryDetailsMutation()
    var {isLoading:isGstLoading,data:gstsData}=useGetAllProductGstsQuery()
     var {isLoading:isSubcatLoading,data:subcatData}=useGetAllSubCategoriesForClientQuery()
     var {isLoading:isunitLoading,data:unitsData}=useGetAllProductUnitsQuery()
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
    //console.log("data",data)
    const status = [
        { value: '1', label: 'Active', color: '#17c666' },
        { value: '0', label: 'Inactive', color: '#ffa21d' }
    ];

    const initialValues = {
        productName: id ? data?.data?.[0].category_name || '' : '',
        productBrand: id ? data?.data?.[0].category_name || '' : '',
        descriptionFirst: id ? data?.data?.[0].category_description || '' : '',
        descriptionSecond: id ? data?.data?.[0].category_description || '' : '',
        subcat_id: id ? data?.data?.[0].category_description || '' : '',
        gstId:id ? data?.data?.[0].category_description || '' : '',
        status: id ? data?.data?.[0].status || '' : '',
        unitId:id ? data?.data?.[0].category_description || '' : '',
        mrp:id ? data?.data?.[0].status || '' : '',
        sale_price: id ? data?.data?.[0].status || '' : '',
        featureImg: id ? data?.data?.[0].category_img || '' : '',
        pustatus: id ? data?.data?.[0].category_img || '' : ''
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
            if (!values.unitId) errors.unitId = "Product Units is required";
            if (!values.sale_price) errors.sale_price = "Sale Price Required";
            if (!values.mrp) errors.mrp = "MRP Required";
            if (!values.pustatus) errors.pustatus = "Product Unit Status Required";
             if (!(values.featureImg instanceof File) &&(typeof values.featureImg !== 'string' || values.featureImg.trim() === '')) { 
                errors.featureImg = "Category image is required";
            }
            return errors;
        },
        onSubmit: async (values) => {
            //console.log("Submitted Values:", values);
            const formData = new FormData();
            formData.append('productName', values.productName);
            formData.append('productBrand', values.productBrand);
            formData.append('descriptionFirst', values.descriptionFirst);
            formData.append('descriptionSecond', values.descriptionSecond);
            formData.append('gstId', values.gstId);
            formData.append('subcat_id', values.subcat_id);
            formData.append('status', values.status);
            formData.append('unitId', values.unitId);
            formData.append('sale_price', values.sale_price);
            formData.append('mrp', values.mrp);
            formData.append('pustatus', values.pustatus);

            const isFile = values.featureImg instanceof File;
            if (isFile) {
                formData.append('featureImg', values.featureImg);
            }
            try {
                if(id)
                {
                    formData.append('id', id);
                    await updateCategoryFn(formData).unwrap()
                    toast.success('Category Updated successfully...');
                }
                else{
                    await addCategoryFn(formData).unwrap();
                    toast.success('Category Added successfully...');
                }
                getAllCatFn()
                navigate('/categories/list');
            } catch (error) {
                console.error('Error adding category:', error);
                toast.error(`Failed to ${id?"update":"add"} category.`);
            }
        },
    });
//     useEffect(() => {
//   if (id && data?.data?.[0]) {
//     const currentPU = String(data.data[0].pustatus);
//     const matchedPU = status.find(opt => opt.value === currentPU);
//     if (matchedPU) {
//       setUnitStatusOption(matchedPU);
//       categoryform.setFieldValue('pustatus', matchedPU.value);
//     }

//     const currentS = String(data.data[0].status);
//     const matchedS = status.find(opt => opt.value === currentS);
//     if (matchedS) {
//       setStatusOption(matchedS);
//       categoryform.setFieldValue('status', matchedS.value);
//     }
//   }
// }, [data, id]);


    useEffect(() => {
        if (id && data?.data?.[0]) {
            const selectedStatus = String(data.data[0].status);
            const matchedOption = status.find(option => option.value === selectedStatus);
            
            if (matchedOption) {
            setSelectedOption(matchedOption);
            categoryform.setFieldValue('status', matchedOption.value);
            }
        }
    }, [data, id]);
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

                    {/* Category Image Upload */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Product Image: </label>
                        </div>
                        <div className="col-lg-8">
                            <div className="mb-4 mb-md-0 d-flex gap-4 your-brand">
                                <label htmlFor='img' className="wd-100 ht-100 position-relative overflow-hidden border border-gray-2 rounded">
                                    <img src={
                                            categoryform.values.featureImg instanceof File
                                            ? URL.createObjectURL(categoryform.values.featureImg)
                                            : categoryform.values.featureImg || '/images/avatar/category.png'
                                        } className="upload-pic img-fluid rounded h-100 w-100" alt="" />
                                    <div className="position-absolute start-50 top-50 end-0 bottom-0 translate-middle h-100 w-100 hstack align-items-center justify-content-center c-pointer upload-button">
                                        <i aria-hidden="true" className='camera-icon'><FiCamera /></i>
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        id='img'
                                        hidden
                                        onChange={(event) => {
                                            const file = event.currentTarget.files[0];
                                            categoryform.setFieldValue('featureImg', file);
                                        }}
                                    />
                                </label>
                                <div className="d-flex flex-column gap-1">
                                    <div className="fs-11 text-gray-500 mt-2"># Upload your product image</div>
                                    <div className="fs-11 text-gray-500"># Avatar size 200x200</div>
                                    <div className="fs-11 text-gray-500"># Max upload size 2MB</div>
                                    <div className="fs-11 text-gray-500"># Allowed file types: png, jpg, jpeg</div>
                                    {categoryform.values.featureImg.name && (
                                        <div className="fs-11 text-primary mt-1">
                                            Selected File: <strong>{categoryform.values.featureImg.name}</strong>
                                        </div>
                                    )}
                                    {categoryform.touched.featureImg && categoryform.errors.featureImg && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.featureImg}</div>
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
                                selectedOption={unitsOptions.find(opt => opt.value === categoryform.values.unitId)}
                                onSelectOption={(option) => {
                                    categoryform.setFieldValue('unitId', option.value);
                                 }}
                             />
                            {categoryform.touched.unitId && categoryform.errors.unitId && (
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.unitId}</div>
                             )}
                    
                        </div>
                    </div>

                    <Input
                        icon='feather-package'
                        label="MRP"
                        labelId="nameInput"
                        placeholder="MRP"
                        {...categoryform.getFieldProps('mrp')}
                    />     
                    {categoryform.touched.mrp && categoryform.errors.mrp && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.mrp}</div>
                        </div>
                    </div>
                    )}   

                    <Input
                        icon='feather-package'
                        label="Sale Price"
                        labelId="nameInput"
                        placeholder="Sale Price"
                        {...categoryform.getFieldProps('sale_price')}
                    />     
                    {categoryform.touched.sale_price && categoryform.errors.sale_price && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.sale_price}</div>
                        </div>
                    </div>
                    )}    

                    <Input
                        icon='feather-package'
                        label="Stock Status"
                        labelId="nameInput"
                        placeholder="Stock Status"
                        {...categoryform.getFieldProps('stock_status')}
                    />     
                    {categoryform.touched.stock_status && categoryform.errors.stock_status && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.stock_status}</div>
                        </div>
                    </div>
                    )} 

                    {/* product unit Status Dropdown */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Status: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={status}
                                selectedOption={unitStatusOption}
                                onSelectOption={(option) => {
                                    setUnitStatusOption(option);
                                    categoryform.setFieldValue('pustatus', option.value);
                                }}
                                />
                            {categoryform.touched.pustatus && categoryform.errors.pustatus && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.pustatus}</div>
                                )}
                        </div>
                    </div>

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
