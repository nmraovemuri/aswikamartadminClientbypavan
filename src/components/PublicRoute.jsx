import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'
import { updateUser } from 'src/features/user/userSlice'
import { useLazyGetUserTokenDetailsQuery } from 'src/services/userApi'

const PublicRoute = () => {
   const [getTokenDetailsFn, { isFetching }] = useLazyGetUserTokenDetailsQuery()
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTokenDetailsFn().unwrap()
        if (res.role === "admin") {
          dispatch(updateUser({
            data: {
              username: res.emailID,
              role: res.role,
              token: res.token
            }
          }))
        }
      } catch (err) {
        console.error("Token validation failed", err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [dispatch, getTokenDetailsFn])
  const token = localStorage.getItem('token');
  const { user } = useSelector(state => state)

  if (loading || isFetching) return <div>Loading...</div>

  // If logged in, redirect to dashboard
  return (token && user.role === "admin") ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;
