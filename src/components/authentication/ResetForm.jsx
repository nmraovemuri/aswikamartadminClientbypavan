import { useFormik } from 'formik';
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Input from '../shared/Input';
import { useAdminForgetPasswordMutation } from 'src/services/userApi';
import { toast } from 'react-toastify';

const ResetForm = ({ path }) => {
    var [changePasswordFn]=useAdminForgetPasswordMutation()
    const [loading, setLoading] = useState(false);
    const initialValues = {
        email: ''
    }; 
    const changepasswordform = useFormik({
            initialValues,
            enableReinitialize: true,
            validate: (values) => {
                const errors = {};
                if (!values.email) errors.email = "Admin Email is Required";
                return errors;
            },
            onSubmit: async (values) => {
                 setLoading(true);
                const payload = {
                                    emailID: values.email
                                };
               // if (id) {
                    //formData.append('customer_id', id);
                    try {
                         await changePasswordFn(payload).unwrap();
                            toast.success('A password reset link has been sent to your email.');
                    } catch (error) {
                        console.error("API Error:", error);
                        toast.error(error?.data?.error || 'Failed to forget password due to an unexpected error.');
                    }
                    finally {
                        setLoading(false); // End loader
                    }
               // }
            }
    
        });
    return (
        <>
            <h2 className="fs-20 fw-bolder mb-4">Reset</h2>
            <h4 className="fs-13 fw-bold mb-2">Reset to your username/password</h4>
            <p className="fs-12 fw-medium text-muted">Enter your email and a reset link will sent to you, let's
                access our the best recommendation for you.</p>
            <form onSubmit={changepasswordform.handleSubmit} className="w-100 mt-4 pt-2">
                <Input
                  icon='feather-email'
                  label="Admin Email"
                  labelId="nameInput"
                  placeholder="Admin Email"
                  {...changepasswordform.getFieldProps('email')}
                />
                {changepasswordform.touched.email && changepasswordform.errors.email && (
                <div className="row mb-4 align-items-center">
                    <div className="col-lg-4">
                    </div>
                     <div className="col-lg-8">
                        <div className="text-danger fs-12 mt-1">{changepasswordform.errors.email}</div>
                        </div>
                    </div>
                )}
                {/* <div className="mb-4">
                    <input className="form-control" placeholder="Email or Username" required />
                </div> */}
                <div className="mt-5">
                    <button type="submit" className="btn btn-lg btn-primary w-100" disabled={loading}>
                       {loading ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" />
                            Sending...
                        </>
                        ) : (
                        'Reset Now'
                        )}
                    </button>
                </div>
            </form>
            {/* <div className="mt-5 text-muted">
                <span> Don't have an account?</span>
                <Link to={path} className="fw-bold"> Create an Account</Link>
            </div> */}
        </>
    )
}

export default ResetForm