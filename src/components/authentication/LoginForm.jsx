import React from 'react'
import { useState } from 'react'
import { FiFacebook, FiGithub, FiTwitter } from 'react-icons/fi'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { updateUser } from 'src/features/user/userSlice'
import { useLoginUserMutation } from 'src/services/userApi'
import { Eye, EyeOff } from 'lucide-react';

const LoginForm = ({ registerPath, resetPath }) => {
   const [signin]= useLoginUserMutation()
   const [loginPasswordVisible, setLoginPasswordVisible] = useState(false);
   var dispatch=useDispatch()
   var navigate=useNavigate()
   const [message, setMessage] = useState('');
   const [success, setSuccess] = useState(null); 
    const [loginData, setLoginData] = useState({
        usernameOrEmail: '',
        password: '',
    });
     const handleLoginChange = (e) => {
        const { id, value } = e.target;
        setLoginData({ ...loginData, [id]: value });
    }; 
    

    const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginData.usernameOrEmail || !loginData.password) {
      setMessage('Please fill in both login fields.');
      setSuccess(false);
      return;
    }
    //console.log("loginData", loginData)
    try {
      const res = await signin({
        emailID: loginData.usernameOrEmail,
        password: loginData.password,
      }).unwrap();

        //const customer = res.customer;
      //console.log("customer", res)
      if (res) {
        window.localStorage.setItem("token",res.token)
        dispatch(updateUser({
                data: {
                username: res.emailID,
                role: "admin",
                token: res.token
                }
            }))
        
        toast.success('Login successful! Redirecting...');
        setMessage('Login successful! Redirecting...');
        setSuccess(true);
        setLoginData({ usernameOrEmail: '', password: '' });
        navigate('/');
      } else {
        setMessage('Please verify your email before login.');
        setSuccess(false);
      }

    } catch (err) {
      setMessage('Login failed. Please check your credentials.');
      setSuccess(false);
    }
  };
    return (
        <>
            {message && !success && (
                  <div className="alert alert-danger">
                    {message}
                  </div>
            )}
            <h2 className="fs-20 fw-bolder mb-4">Login</h2>
            <form onSubmit={handleLogin} className="w-100 mt-4 pt-2">
                <div className="mb-4">
                    <input type="email" id="usernameOrEmail" className="form-control" placeholder="Email or Username" value={loginData.usernameOrEmail} onChange={handleLoginChange} required />
                </div>
                <div className="mb-3 position-relative">
                    <input type={loginPasswordVisible ? 'text' : 'password'} id="password" className="form-control pr-5" value={loginData.password} onChange={handleLoginChange} placeholder="Password"  required />
                    <span
                      className="position-absolute  top-50 end-0 translate-middle-y me-16 cursor-pointer"
                      onClick={() => setLoginPasswordVisible(!loginPasswordVisible)} style={{ zIndex: 2 }}
                    >
                      {loginPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                    </span>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                    <div>
                        <div className="custom-control custom-checkbox">
                            <input type="checkbox" className="custom-control-input" id="rememberMe" />
                            <label className="custom-control-label c-pointer" htmlFor="rememberMe">Remember Me</label>
                        </div>
                    </div>
                    <div>
                        <Link to={resetPath} className="fs-11 text-primary">Forget password?</Link>
                    </div>
                </div>
                <div className="mt-5">
                    <button type="submit" className="btn btn-lg btn-primary w-100">Login</button>
                </div>
            </form>
            {/* <div className="w-100 mt-5 text-center mx-auto">
                <div className="mb-4 border-bottom position-relative"><span className="small py-1 px-3 text-uppercase text-muted bg-white position-absolute translate-middle">or</span></div>
                <div className="d-flex align-items-center justify-content-center gap-2">
                    <a href="#" className="btn btn-light-brand flex-fill" data-bs-toggle="tooltip" data-bs-trigger="hover" title="Login with Facebook">
                        <FiFacebook size={16} />
                    </a>
                    <a href="#" className="btn btn-light-brand flex-fill" data-bs-toggle="tooltip" data-bs-trigger="hover" title="Login with Twitter">
                        <FiTwitter size={16} />
                    </a>
                    <a href="#" className="btn btn-light-brand flex-fill" data-bs-toggle="tooltip" data-bs-trigger="hover" title="Login with Github">
                        <FiGithub size={16} className='text' />
                    </a>
                </div>
            </div> */}
            {/* <div className="mt-5 text-muted">
                <span> Don't have an account?</span>
                <Link to={registerPath} className="fw-bold"> Create an Account</Link>
            </div> */}
        </>
    )
}

export default LoginForm