import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCheckCustomerEmailExistsMutation, useCreateCustomerByAdminMutation, useGetCustomerDetailsByIdQuery, useLazyGetAllCustomersQuery, useUpdateCustomerByAdminMutation } from 'src/services/customerApi';

const TabProfile = () => {
    var {id}=useParams()
    const [emailVerifiedOption, setEmailVerifiedOption] = useState(null);
    const [phoneVerifiedOption, setPhoneVerifiedOption] = useState(null);
    const [locationOption, setLocationOption] = useState(null);
    const [sourceAppOption, setSourceAppOption] = useState(null);
    const [statusOption, setStatusOption] = useState(null);
    const [addCustomerFn] = useCreateCustomerByAdminMutation();
    var [getAllCustomerFn]=useLazyGetAllCustomersQuery()
    const navigate = useNavigate();
    var {isLoading,data}=useGetCustomerDetailsByIdQuery(id, { skip: !id })
    var [updateCustomerFn]=useUpdateCustomerByAdminMutation()
    var [checkEmailExistsFn]=useCheckCustomerEmailExistsMutation()
    //console.log("data",data)
    const checkEmailFn = async (email,id = null) => {
        try {
            const response = await checkEmailExistsFn({ email_id: email,id }).unwrap();
            //console.log("check email response", response);
            return response.status === "failed"; // true = email exists
        } catch (error) {
           // console.error("Error checking email:", error);
            return false;
        }
    };

    const status = [
        { value: '1', label: 'Active', color: '#17c666' },
        { value: '0', label: 'Inactive', color: '#ffa21d' }
    ];

    const verifystatus = [
        { value: '1', label: 'Verified', color: '#17c666' },
        { value: '0', label: 'Not Verified', color: '#ffa21d' }
    ];

    const sourceAppData = [
        { value: 'W', label: 'Web' },
        { value: 'M', label: 'Mobile' }
    ];

    const locationsdata = [
        { value: 'Balangar', label: 'Balangar' },
        { value: 'Chintal', label: 'Chintal' },
        { value: 'Jagdigirigutta', label: 'Jagdigirigutta' },
        { value: 'Pragathi Nagar', label: 'Pragathi Nagar' },
        { value: 'Jeedimetla', label: 'Jeedimetla' },
        { value: 'Suchitra', label: 'Suchitra' },
        { value: 'Shapur', label: 'Shapur' },
        { value: 'Gandi Misamma', label: 'Gandi Misamma' },
        { value: 'Kompally', label: 'Kompally' }
    ];

    const initialValues = {
        customerUsername: id ? data?.customer_details?.username || '' : '',
        first_name: id ? data?.customer_details?.first_name || '' : '',
        last_name: id ? data?.customer_details?.last_name || '' : '',
        email_id: id ? data?.customer_details?.email_id || '' : '',
        mobile: id ? data?.customer_details?.mobile || '' : '',
        password: id ? data?.customer_details?.password || '' : '',
        location: id ? data?.customer_details?.location || '' : '',
        email_id_verified: id ? data?.customer_details?.email_id_verified || '' : '',
        phone_verified: id ? data?.customer_details?.phone_verified || '' : '',
        is_active: id ? data?.customer_details?.is_active || '' : '',
        source_app: id ? data?.customer_details?.source_app || '' : ''
    };
    //console.log("initialValues",initialValues)

    const categoryform = useFormik({
        initialValues,
        enableReinitialize: true,
        validate: (values) => {
            const errors = {};
            if (!values.customerUsername) errors.customerUsername = "Customer User name is Required";
            if (!values.first_name) errors.first_name = "Customer First name is required";
            if (!values.last_name) errors.last_name = "Customer Last name Required";
            if (!values.email_id) errors.email_id = "Customer Email Required";
             else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email_id)) errors.email_id = "Invalid email address";
            if (!values.mobile) errors.mobile = "Customer Mobile Required";
            if (!id && !values.password) errors.password = "Customer Password Required";
            if (!values.location) errors.location = "Customer Location Required";
            if (!values.email_id_verified) errors.email_id_verified = "Customer Email verified Required";
            if (!values.phone_verified) errors.phone_verified = "Customer Phone verified Required";
            if (!values.is_active) errors.is_active = "Customer Status Required";
            if (!values.source_app) errors.source_app = "Customer Source of app Required";
            return errors;
        },
        onSubmit: async (values, { setFieldError }) => {
            const emailExists=await checkEmailFn(values.email_id,id)
            console.log("emailExists",emailExists)
            if (emailExists) {
                setFieldError('email_id', 'This email is already taken');
                return; 
            }
            const formData = new FormData();
            formData.append('username', values.customerUsername);
            formData.append('first_name', values.first_name);
            formData.append('last_name', values.last_name);
            formData.append('email_id', values.email_id);
            formData.append('mobile', values.mobile);
            formData.append('password', values.password);
            formData.append('location', values.location);
            formData.append('email_id_verified', values.email_id_verified);
            formData.append('phone_verified', values.phone_verified);
            formData.append('is_active', values.is_active);
            formData.append('source_app', values.source_app);
            try {
                if(id)
                {
                    formData.append('id', id);
                    await updateCustomerFn(formData).unwrap()
                    toast.success('Customer Updated successfully...');
                }
                else{
                    await addCustomerFn(formData).unwrap();
                    toast.success('Customer Added successfully...');
                }
                getAllCustomerFn()
                navigate('/customers/list');
            } catch (error) {
                console.error('Error adding customer:', error);
                toast.error(`Failed to ${id?"update":"add"} customer.`);
            }
        },
    });

    useEffect(() => {
        if (id && data?.customer_details) {
            const { email_id_verified, phone_verified, location, source_app, is_active } = data?.customer_details;
            console.log("phone_verified",phone_verified)
            const emailOption = verifystatus.find(opt => opt.value === String(email_id_verified));
            const phoneOption = verifystatus.find(opt => opt.value === String(phone_verified));
            const locationOpt = locationsdata.find(opt => opt.value === location);
            const sourceAppOpt = sourceAppData.find(opt => opt.value === source_app);
            const statusOpt = status.find(opt => opt.value === String(is_active));

            if (phoneOption) {
            setPhoneVerifiedOption(phoneOption);
            categoryform.setFieldValue('phone_verified', phoneOption.value);
            }
            if (emailOption) {
            setEmailVerifiedOption(emailOption);
            categoryform.setFieldValue('email_id_verified', emailOption.value);
            }
            if (locationOpt) {
            setLocationOption(locationOpt);
            categoryform.setFieldValue('location', locationOpt.value);
            }
            if (sourceAppOpt) {
            setSourceAppOption(sourceAppOpt);
            categoryform.setFieldValue('source_app', sourceAppOpt.value);
            }
            if (statusOpt) {
            setStatusOption(statusOpt);
            categoryform.setFieldValue('is_active', statusOpt.value);
            }
            //setEmailVerifiedOption(emailOption || null);
           // setPhoneVerifiedOption(phoneOption || null);
            //setLocationOption(locationOpt || null);
            //setSourceAppOption(sourceAppOpt || null);
           // setStatusOption(statusOpt || null);
        }
    }, [data, id]);

    //console.log("Selected option:", selectedOption);
    return (
        <div className="tab-pane fade show active" id="profileTab" role="tabpanel">
            <div className="card-body personal-info">
                <div className="mb-4 d-flex align-items-center justify-content-between">
                    <h5 className="fw-bold mb-0 me-4">
                        <span className="d-block mb-2">{id?"Edit":"Add"} Customers:</span>
                        <span className="fs-12 fw-normal text-muted text-truncate-1-line">{id?"Edit":"Add a new"} customer here</span>
                    </h5>
                </div>

                <form onSubmit={categoryform.handleSubmit}>

                    {/* Customer User Name */}
                    <Input
                        icon='feather-package'
                        label="Customer User Name"
                        labelId="nameInput"
                        placeholder="Customer User Name"
                        {...categoryform.getFieldProps('customerUsername')}
                    />
                    {categoryform.touched.customerUsername && categoryform.errors.customerUsername && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.customerUsername}</div>
                        </div>
                    </div>
                    )}

                    {/* Customer first Name */}
                    <Input
                        icon='feather-package'
                        label="First Name"
                        labelId="nameInput"
                        placeholder="First Name"
                        {...categoryform.getFieldProps('first_name')}
                    />
                    {categoryform.touched.first_name && categoryform.errors.first_name && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.first_name}</div>
                        </div>
                    </div>
                    )}

                    {/* Customer last Name */}
                    <Input
                        icon='feather-package'
                        label="Last Name"
                        labelId="nameInput"
                        placeholder="Last Name"
                        {...categoryform.getFieldProps('last_name')}
                    />
                    {categoryform.touched.last_name && categoryform.errors.last_name && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.last_name}</div>
                        </div>
                    </div>
                    )}

                    {/* Customer Email */}
                    <Input
                        icon='feather-package'
                        label="Email Id"
                        labelId="nameInput"
                        placeholder="Email Id"
                        {...categoryform.getFieldProps('email_id')}
                    />
                    {categoryform.touched.email_id && categoryform.errors.email_id && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.email_id}</div>
                        </div>
                    </div>
                    )}

                    {/* Password */}
                    {!id && (
                        <>
                        <Input
                            icon='feather-package'
                            label="Password"
                            labelId="nameInput"
                            placeholder="Passwpord"
                            {...categoryform.getFieldProps('password')}
                        />
                        {categoryform.touched.password && categoryform.errors.password && (
                        <div className="row mb-4 align-items-center">
                            <div className="col-lg-4">
                            </div>
                            <div className="col-lg-8">
                                <div className="text-danger fs-12 mt-1">{categoryform.errors.password}</div>
                            </div>
                        </div>
                        )}
                        </>
                    )
                    }
                    

                    {/* Customer Mobile */}
                    <Input
                        icon='feather-package'
                        label="Mobile"
                        labelId="nameInput"
                        placeholder="Mobile"
                        {...categoryform.getFieldProps('mobile')}
                    />
                    {categoryform.touched.mobile && categoryform.errors.mobile && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.mobile}</div>
                        </div>
                    </div>
                    )}

                    {/* Customer Email id verified */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Email ID Verified: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={verifystatus}
                                selectedOption={emailVerifiedOption}
                                onSelectOption={(option) => {
                                    setEmailVerifiedOption(option);
                                    categoryform.setFieldValue('email_id_verified', option.value);
                                }}
                            />
                            {categoryform.touched.email_id_verified && categoryform.errors.email_id_verified && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.email_id_verified}</div>
                                )}
                        </div>
                    </div>

                    {/* Customer Mobile verified */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Mobile Verified: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={verifystatus}
                                selectedOption={phoneVerifiedOption}
                                onSelectOption={(option) => {
                                    setPhoneVerifiedOption(option);
                                    categoryform.setFieldValue('phone_verified', option.value);
                                }}
                                />
                            {categoryform.touched.phone_verified && categoryform.errors.phone_verified && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.phone_verified}</div>
                                )}
                        </div>
                    </div>

                    {/* Customer Location */}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Location: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={locationsdata}
                                selectedOption={locationOption}
                                onSelectOption={(option) => {
                                    setLocationOption(option);
                                    categoryform.setFieldValue('location', option.value);
                                }}
                                />
                            {categoryform.touched.location && categoryform.errors.location && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.location}</div>
                                )}
                        </div>
                    </div>

                    {/* Customer Source App*/}
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                            <label className="fw-semibold">Source App: </label>
                        </div>
                        <div className="col-lg-8">
                            <SelectDropdown
                                options={sourceAppData}
                                selectedOption={sourceAppOption}
                                onSelectOption={(option) => {
                                    setSourceAppOption(option);
                                    categoryform.setFieldValue('source_app', option.value);
                                }}
                                />
                            {categoryform.touched.source_app && categoryform.errors.source_app && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.source_app}</div>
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
                                selectedOption={statusOption}
                                onSelectOption={(option) => {
                                    setStatusOption(option);
                                    categoryform.setFieldValue('is_active', option.value);
                                }}
                                />
                            {categoryform.touched.is_active && categoryform.errors.is_active && (
                                        <div className="text-danger fs-12 mt-1">{categoryform.errors.is_active}</div>
                                )}
                        </div>
                    </div>
                                

                    {/* Submit Button */}
                    <div className="row mt-3">
                        <div className="col-lg-8 offset-lg-4">
                            <button className="btn btn-primary text-dark" type="submit">
                                {id?"Update":"Add"} Customer
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TabProfile;
