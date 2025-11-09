import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'


export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://aswikamart.com:4000' }),
  endpoints: (builder) => ({
    loginUser:builder.mutation({
        query:(user)=>{
            return {
                url:"/adminsignin",
                method:"POST",
                body:user
            }
        }
    }),

    getUserTokenDetails:builder.query({
      query:()=>{
          return {
              url:"/adminTokenDetails",
              method:"GET",
              headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
      }
    }),

    changeAdminPassword:builder.mutation({
      query:(data)=>{
          return {
              url:"/change_admin_password",
              method:"POST",
              body:data,
              headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
      }
    }),

    adminForgetPassword:builder.mutation({
      query:(data)=>{
          return {
              url:"/adminForgotPassword",
              method:"POST",
              body:data
          }
      }
    }),

    adminForgetChangePassword:builder.mutation({
      query:(data)=>{
          return {
              url:"/changeAdminForgetPassword",
              method:"POST",
              body:data
          }
      }
    }),

  }),
})


export const { 
  useLoginUserMutation,
  useGetUserTokenDetailsQuery,
  useLazyGetUserTokenDetailsQuery,
  useChangeAdminPasswordMutation,
  useAdminForgetPasswordMutation,
  useAdminForgetChangePasswordMutation
} = userApi

