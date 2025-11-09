import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import {  useGetAllCategoriesClientQuery} from 'src/services/categoriesApi';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAddSubCategoryDetailsMutation, useLazyGetAllSubCategoriesQuery, useSubcategoryDetailsByIdQuery, useUpdateSubCategoryDetailsMutation } from 'src/services/subcategoriesApi';

const TabProfile = () => {
    var {id}=useParams()
    const [selectedOption, setSelectedOption] = useState(null);
    const [addSubCategoryFn] = useAddSubCategoryDetailsMutation()
    var [getAllCatFn]=useLazyGetAllSubCategoriesQuery()
    const navigate = useNavigate();
    var {isLoading:isSubcatLoading,data:subcategoriesData }=useSubcategoryDetailsByIdQuery(id, { skip: !id })
    var [updateSubCategoryFn]=useUpdateSubCategoryDetailsMutation()
    var {isLoading:isCatLoading,data:categoriesData}=useGetAllCategoriesClientQuery()
    const categoryOptions = categoriesData?.data?.map(cat => ({
                                label: cat.category_name,
                                value: cat.id
                            })) || [];
    //console.log("data",data)
    const status = [
        { value: '1', label: 'Active', color: '#17c666' },
        { value: '0', label: 'Inactive', color: '#ffa21d' }
    ];

    const initialValues = {
        subCategoryName: id ? subcategoriesData?.data?.[0].sub_category_name || '' : '',
        categoryId: id ? subcategoriesData?.data?.[0].category_id || '' : '',
        status: id ? subcategoriesData?.data?.[0].status || '' : '',
        featureImg: id ? subcategoriesData?.data?.[0].sc_img_home || '' : '',
        coverImg:id ? subcategoriesData?.data?.[0].sc_img_inner || '' : ''
    };
    //console.log("initialValues",initialValues)

    const categoryform = useFormik({
        initialValues,
        enableReinitialize: true,
        validate: (values) => {
            const errors = {};
            if (!values.subCategoryName) errors.subCategoryName = "Subcategory name is Required";
            if (!values.categoryId) errors.categoryId = "category you have to must be selected";
            if (!values.status) errors.status = "Subcategory Status Required";
             if (!(values.featureImg instanceof File) &&(typeof values.featureImg !== 'string' || values.featureImg.trim() === '')) { 
                errors.featureImg = "Subcategory image is required";
            }
            if (!(values.coverImg instanceof File) &&(typeof values.coverImg !== 'string' || values.coverImg.trim() === '')) {
                errors.coverImg = "Cover image is required";
            }
            return errors;
        },
        onSubmit: async (values) => {
            //console.log("Submitted Values:", values);
            const formData = new FormData();
            formData.append('subCategoryName', values.subCategoryName);
            formData.append('categoryId', values.categoryId);
            formData.append('status', values.status);
            const isFile1 = values.featureImg instanceof File;
            const isFile2=values.coverImg instanceof File;
            if (isFile1) {
                formData.append('featureImg', values.featureImg);
            }
            if (isFile2) {
                formData.append('coverImg', values.coverImg);
            }
            try {
                if(id)
                {
                    formData.append('id', id);
                    await updateSubCategoryFn(formData).unwrap()
                    toast.success('SubCategory Updated successfully...');
                }
                else{
                    await addSubCategoryFn(formData).unwrap();
                    toast.success('SubCategory Added successfully...');
                }
                getAllCatFn()
                navigate('/subcategories/list');
            } catch (error) {
                console.error('Error adding subcategory:', error);
                toast.error(`Failed to ${id?"update":"add"} subcategory.`);
            }
        },
    });

    useEffect(() => {
        if (id && subcategoriesData?.data?.[0]) {
            const selectedStatus = String(subcategoriesData.data[0].status);
            const matchedOption = status.find(option => option.value === selectedStatus);
            
            if (matchedOption) {
            setSelectedOption(matchedOption);
            categoryform.setFieldValue('status', matchedOption.value);
            }
        }
    }, [subcategoriesData, id]);
    //console.log("Selected option:", selectedOption);
    return (
        <div className="tab-pane fade show active" id="profileTab" role="tabpanel">
            <div className="card-body personal-info">
                <div className="mb-4 d-flex align-items-center justify-content-between">
                    <h5 className="fw-bold mb-0 me-4">
                        <span className="d-block mb-2">{id?"Edit":"Add"} Subcategory:</span>
                        <span className="fs-12 fw-normal text-muted text-truncate-1-line">{id?"Edit":"Add a new"} subcategory here</span>
                    </h5>
                </div>

                <form onSubmit={categoryform.handleSubmit}>
                    {/* Category Image Upload */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Subcategory Image: </label>
                        </div>
                        <div className="col-lg-8">
                            <div className="mb-4 mb-md-0 d-flex gap-4 your-brand">
                                <label htmlFor='featureImg' className="wd-100 ht-100 position-relative overflow-hidden border border-gray-2 rounded">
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
                                        id='featureImg'
                                        hidden
                                        onChange={(event) => {
                                            const file = event.currentTarget.files[0];
                                            categoryform.setFieldValue('featureImg', file);
                                        }}
                                    />
                                    
                                </label>
                                <div className="d-flex flex-column gap-1">
                                    <div className="fs-11 text-gray-500 mt-2"># Upload your profile image</div>
                                    <div className="fs-11 text-gray-500"># Avatar size 150x150</div>
                                    <div className="fs-11 text-gray-500"># Max upload size 2MB</div>
                                    <div className="fs-11 text-gray-500"># Allowed file types: png, jpg, jpeg</div>
                                    {categoryform.values.featureImg.name && (
                                        <div className="fs-11 text-primary mt-1">
                                            Selected File: <strong>{categoryform.values.featureImg.name}</strong>
                                        </div>
                                        )}
                                    {categoryform.touched.featureImg &&categoryform.errors.featureImg && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.featureImg}</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Subcategory Cover Image: </label>
                        </div>
                        <div className="col-lg-8">
                            <div className="mb-4 mb-md-0 d-flex gap-4 your-brand">
                                <label htmlFor='coverImg' className="wd-100 ht-100 position-relative overflow-hidden border border-gray-2 rounded">
                                    <img src={
                                            categoryform.values.coverImg instanceof File
                                            ? URL.createObjectURL(categoryform.values.coverImg)
                                            : categoryform.values.coverImg || '/images/avatar/category.png'
                                        } className="upload-pic img-fluid rounded h-100 w-100" alt="" />
                                    <div className="position-absolute start-50 top-50 end-0 bottom-0 translate-middle h-100 w-100 hstack align-items-center justify-content-center c-pointer upload-button">
                                        <i aria-hidden="true" className='camera-icon'><FiCamera /></i>
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        id='coverImg'
                                        hidden
                                        onChange={(event) => {
                                            const file = event.currentTarget.files[0];
                                            categoryform.setFieldValue('coverImg', file);
                                        }}
                                    />
                                </label>
                                <div className="d-flex flex-column gap-1">
                                    <div className="fs-11 text-gray-500 mt-2"># Upload your profile image</div>
                                    <div className="fs-11 text-gray-500"># Avatar size 150x150</div>
                                    <div className="fs-11 text-gray-500"># Max upload size 2MB</div>
                                    <div className="fs-11 text-gray-500"># Allowed file types: png, jpg, jpeg</div>
                                    {categoryform.values.coverImg.name && (
                                        <div className="fs-11 text-primary mt-1">
                                            Selected File: <strong>{categoryform.values.coverImg.name}</strong>
                                        </div>
                                        )}
                                    {categoryform.touched.coverImg && categoryform.errors.coverImg && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.coverImg}</div>
                                    )}

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category Name */}
                    <Input
                        icon='feather-package'
                        label="Subcategory Name"
                        labelId="nameInput"
                        placeholder="Subcategory Name"
                        {...categoryform.getFieldProps('subCategoryName')}
                    />
                    {categoryform.touched.subCategoryName && categoryform.errors.subCategoryName && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.subCategoryName}</div>
                        </div>
                    </div>
                    )}


                    {/* Category Description */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Select Category: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={categoryOptions}
                                selectedOption={categoryOptions.find(opt => opt.value === categoryform.values.categoryId)}
                                onSelectOption={(option) => {
                                    categoryform.setFieldValue('categoryId', option.value);
                                }}
                            />
                            {categoryform.touched.categoryId && categoryform.errors.categoryId && (
                                <div className="text-danger fs-12 mt-1">{categoryform.errors.categoryId}</div>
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

                    {/* Submit Button */}
                    <div className="row mt-3">
                        <div className="col-lg-8 offset-lg-4">
                            <button className="btn btn-primary text-dark" type="submit">
                                {id?"Update":"Add"} Subcategory
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TabProfile;
