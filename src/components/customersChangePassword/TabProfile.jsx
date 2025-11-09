import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useChangePasswordCustomerByAdminMutation, useCheckCustomerEmailExistsMutation, useCreateCustomerByAdminMutation, useGetAllCustomersQuery, useGetCustomerDetailsByIdQuery, useLazyGetAllCustomersQuery, useUpdateCustomerByAdminMutation } from 'src/services/customerApi';

const TabProfile = () => {
    var {id}=useParams()
    const [addCustomerFn] = useCreateCustomerByAdminMutation();
    var [getAllCustomerFn]=useLazyGetAllCustomersQuery()
    const navigate = useNavigate();
    var {isLoading,data}=useGetCustomerDetailsByIdQuery(id, { skip: !id })
    var [updateCustomerFn]=useUpdateCustomerByAdminMutation()
    var [changePasswordFn]=useChangePasswordCustomerByAdminMutation()

    const initialValues = {
        old_password: '',
        new_password: '',
        confirm_password: '',
    };
    //console.log("initialValues",initialValues)

    const categoryform = useFormik({
        initialValues,
        enableReinitialize: true,
        validate: (values) => {
            const errors = {};
            if (!values.old_password) errors.old_password = "Customer Old Password is Required";
            if (!values.new_password) errors.new_password = "Customer New Password is required";
            if (!values.confirm_password) {
                errors.confirm_password = "Confirm Password is required";
            } else if (values.confirm_password !== values.new_password) {
                errors.confirm_password = "Passwords do not match";
            }
            return errors;
        },
        onSubmit: async (values) => {
            const formData = new FormData();
            formData.append('old_password', values.old_password);
            formData.append('new_password', values.new_password);

            if (id) {
                formData.append('customer_id', id);
                try {
                    const res = await changePasswordFn(formData).unwrap();
                    console.log("res", res);

                    if (res.status === "success") {
                        toast.success('Customer password changed successfully.');
                        getAllCustomerFn();
                        navigate('/customers/list');
                    } else {
                        toast.error(res.message || 'Failed to change password.');
                    }
                } catch (error) {
                    console.error("API Error:", error);
                    toast.error(error?.data?.message || 'Failed to change password due to an unexpected error.');
                }
            }
        }

    });

    

    //console.log("Selected option:", selectedOption);
    return (
        <div className="tab-pane fade show active" id="profileTab" role="tabpanel">
            <div className="card-body personal-info">
                <div className="mb-4 d-flex align-items-center justify-content-between">
                    <h5 className="fw-bold mb-0 me-4">
                        <span className="d-block mb-2">Change Password:</span>
                        <span className="fs-12 fw-normal text-muted text-truncate-1-line">Change password for customer here</span>
                    </h5>
                </div>

                <form onSubmit={categoryform.handleSubmit}>

                    {/* Customer Old Password */}
                    <Input
                        icon='feather-package'
                        label="Customer Old Password"
                        labelId="nameInput"
                        placeholder="Customer Old Password"
                        {...categoryform.getFieldProps('old_password')}
                    />
                    {categoryform.touched.old_password && categoryform.errors.old_password && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.old_password}</div>
                        </div>
                    </div>
                    )}

                    {/* Customer New Password */}
                    <Input
                        icon='feather-package'
                        label="Customer New Password"
                        labelId="nameInput"
                        placeholder="Customer New Password"
                        {...categoryform.getFieldProps('new_password')}
                    />
                    {categoryform.touched.new_password && categoryform.errors.new_password && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.new_password}</div>
                        </div>
                    </div>
                    )}

                    {/* Customer Confirm Password */}
                    <Input
                        icon='feather-package'
                        label="Customer confirm Password"
                        labelId="nameInput"
                        placeholder="Customer Confirm Password"
                        {...categoryform.getFieldProps('confirm_password')}
                    />
                    {categoryform.touched.confirm_password && categoryform.errors.confirm_password && (
                    <div className="row mb-4 align-items-center">
                        <div className="col-lg-4">
                        </div>
                        <div className="col-lg-8">
                            <div className="text-danger fs-12 mt-1">{categoryform.errors.confirm_password}</div>
                        </div>
                    </div>
                    )}

                    {/* Submit Button */}
                    <div className="row mt-3">
                        <div className="col-lg-8 offset-lg-4">
                            <button className="btn btn-primary text-dark" type="submit">
                                Change Password
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TabProfile;
