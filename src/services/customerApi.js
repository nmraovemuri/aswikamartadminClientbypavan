import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const customerApi = createApi({
  reducerPath: 'customerApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://aswikamart.com:4000' }),
  endpoints: (builder) => ({
    getAllCustomers: builder.query({
      query: () => {
        return {
          url: "/admin/getAllCustomers",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    getCustomerDetailsById: builder.query({
      query: (id) => {
        return {
          url: `/getCustomerDetailsById/${id}`,
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    changeCustomerStatusById: builder.mutation({
      query: (data) => {
        return {
          url: `updateStatusCustomer`,
          method: "PUT",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    checkCustomerEmailExists: builder.mutation({
      query: (data) => {
        return {
          url: `/checkEmailAlreadyExisted`,
          method: "POST",
          body:data
        }
      }
    }),
    createCustomerByAdmin: builder.mutation({
      query: (data) => {
        return {
          url: `/admin/createCustomer`,
          method: "POST",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    updateCustomerByAdmin: builder.mutation({
      query: (data) => {
        return {
          url: `/admin/updateCustomerProfileByAdmin`,
          method: "PUT",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    deleteCustomerByAdmin: builder.mutation({
      query: (id) => {
        return {
          url: `/admin/deleteCustomer/${id}`,
          method: "DELETE",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    changePasswordCustomerByAdmin: builder.mutation({
      query: (data) => {
        return {
          url: `/customer_change_password`,
          method: "POST",
          body:data
        }
      }
    }),
    getCountmonthsCustomers: builder.query({
      query: () => {
        return {
          url: "/admin/getCountMonthsCustomers",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
  }),
})

export const { 
    useGetAllCustomersQuery,
    useLazyGetAllCustomersQuery,
    useGetCustomerDetailsByIdQuery,
    useChangeCustomerStatusByIdMutation,
    useCheckCustomerEmailExistsMutation,
    useCreateCustomerByAdminMutation,
    useUpdateCustomerByAdminMutation,
    useDeleteCustomerByAdminMutation,
    useChangePasswordCustomerByAdminMutation,
    useGetCountmonthsCustomersQuery
 } = customerApi

