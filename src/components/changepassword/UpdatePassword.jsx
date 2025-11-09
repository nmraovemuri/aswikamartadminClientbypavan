import React, { useEffect, useState } from 'react';
import { FiCamera } from 'react-icons/fi';
import TextArea from '@/components/shared/TextArea';
import SelectDropdown from '@/components/shared/SelectDropdown';
import Input from '@/components/shared/Input';
import { useFormik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useChangeAdminPasswordMutation } from 'src/services/userApi';
import { useDispatch, useSelector } from 'react-redux';

const UpdatePassword = () => {
    var {id}=useParams()
    const navigate = useNavigate();
    var [changePasswordFn]=useChangeAdminPasswordMutation()
    var dispatch= useDispatch()
    var {user}= useSelector(state=>state)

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
            if (!values.old_password) errors.old_password = "Admin Old Password is Required";
            if (!values.new_password) {
                errors.new_password = "Admin New Password is required";
            } else if (values.new_password.length < 4) {
                errors.new_password = "Password must be at least 4 characters long";
            }
            if (!values.confirm_password) {
                errors.confirm_password = "Confirm Password is required";
            } else if (values.confirm_password !== values.new_password) {
                errors.confirm_password = "Passwords do not match";
            }
            return errors;
        },
        onSubmit: async (values) => {
            const payload = {
                                oldPassword: values.old_password,
                                newPassword: values.new_password,
                                emailID: user.username,
                            };
           // if (id) {
                //formData.append('customer_id', id);
                try {
                    const res = await changePasswordFn(payload).unwrap();
                    //console.log("responce",res)
                    if (res.status === "success") {
                        toast.success('Admin password changed successfully.');
                        navigate("/")
                    } else {
                        toast.error(res.error || 'Failed to change password.');
                    }
                } catch (error) {
                    console.error("API Error:", error);
                    toast.error(error?.data?.error || 'Failed to change password due to an unexpected error.');
                }
           // }
        }

    });

    

    //console.log("Selected option:", selectedOption);
    return (
         <div className="col-lg-12">
            <div className="card border-top-0">
                <div className="card-header p-0">
                    
                </div> 
                <div className="tab-content">
                    <div className="tab-pane fade show active" id="profileTab" role="tabpanel">
                        <div className="card-body personal-info">
                            <div className="mb-4 d-flex align-items-center justify-content-between">
                                <h5 className="fw-bold mb-0 me-4">
                                    <span className="d-block mb-2">Change Password:</span>
                                    <span className="fs-12 fw-normal text-muted text-truncate-1-line">Change password for admin here</span>
                                </h5>
                            </div>

                            <form onSubmit={categoryform.handleSubmit}>

                                {/* Admin Old Password */}
                                <Input
                                    icon='feather-lock'
                                    label="Admin Old Password"
                                    labelId="nameInput"
                                    placeholder="Admin Old Password"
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

                                {/* Admin New Password */}
                                <Input
                                    icon='feather-lock'
                                    label="Admin New Password"
                                    labelId="nameInput"
                                    placeholder="Admin New Password"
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

                                {/* Admin Confirm Password */}
                                <Input
                                    icon='feather-lock'
                                    label="Admin confirm Password"
                                    labelId="nameInput"
                                    placeholder="Admin Confirm Password"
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
                </div>
            </div>
        </div>
        
    );
};

export default UpdatePassword;
