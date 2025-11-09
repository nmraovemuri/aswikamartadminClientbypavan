import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const LayoutAuth = () => {
    return (
        <>
            <Outlet />
             <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} newestOnTop closeButton={false} />
        </>
    )
}

export default LayoutAuth