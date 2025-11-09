import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import { useAddCategoryDetailsMutation, useCategoryDetailsByIdQuery, useLazyGetAllCategoriesQuery, useUpdateCategoryDetailsMutation } from 'src/services/categoriesApi';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const TabProfile = () => {
    var {id}=useParams()
    const [selectedOption, setSelectedOption] = useState(null);
    const [addCategoryFn] = useAddCategoryDetailsMutation();
    var [getAllCatFn]=useLazyGetAllCategoriesQuery()
    const navigate = useNavigate();
    var {isLoading,data}=useCategoryDetailsByIdQuery(id, { skip: !id })
    var [updateCategoryFn]=useUpdateCategoryDetailsMutation()
    //console.log("data",data)
    const status = [
        { value: '1', label: 'Active', color: '#17c666' },
        { value: '0', label: 'Inactive', color: '#ffa21d' }
    ];

    const initialValues = {
        categoryName: id ? data?.data?.[0].category_name || '' : '',
        description: id ? data?.data?.[0].category_description || '' : '',
        status: id ? data?.data?.[0].status || '' : '',
        featureImg: id ? data?.data?.[0].category_img || '' : ''
    };
    //console.log("initialValues",initialValues)

    const categoryform = useFormik({
        initialValues,
        enableReinitialize: true,
        validate: (values) => {
            const errors = {};
            if (!values.categoryName) errors.categoryName = "Category name is Required";
            if (!values.description) errors.description = "Category Discription is required";
            if (!values.status) errors.status = "Category Status Required";
             if (!(values.featureImg instanceof File) &&(typeof values.featureImg !== 'string' || values.featureImg.trim() === '')) { 
                errors.featureImg = "Category image is required";
            }
            return errors;
        },
        onSubmit: async (values) => {
            //console.log("Submitted Values:", values);
            const formData = new FormData();
            formData.append('categoryName', values.categoryName);
            formData.append('description', values.description);
            formData.append('status', values.status);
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
                        <span className="d-block mb-2">{id?"Edit":"Add"} Category:</span>
                        <span className="fs-12 fw-normal text-muted text-truncate-1-line">{id?"Edit":"Add a new"} category here</span>
                    </h5>
                </div>

                <form onSubmit={categoryform.handleSubmit}>
                    {/* Category Image Upload */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Category Image: </label>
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
                                    <div className="fs-11 text-gray-500 mt-2"># Upload your profile image</div>
                                    <div className="fs-11 text-gray-500"># Avatar size 150x150</div>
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

                    {/* Category Name */}
                    <Input
                        icon='feather-package'
                        label="Category Name"
                        labelId="nameInput"
                        placeholder="Category Name"
                        {...categoryform.getFieldProps('categoryName')}
                    />
                    {categoryform.touched.categoryName && categoryform.errors.categoryName && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.categoryName}</div>
                        </div>
                    </div>
                    )}

                    {/* Category Description */}
                    <TextArea
                        icon="feather-file-text"
                        label="Category Description"
                        labelId="descriptionInput"
                        placeholder="Category Description"
                        row="2"
                        {...categoryform.getFieldProps('description')}
                    />
                    {categoryform.touched.description && categoryform.errors.description && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.description}</div>
                        </div>
                    </div>
                    )}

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
                                {id?"Update":"Add"} Category
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TabProfile;
