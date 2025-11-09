import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const ordersApi = createApi({
  reducerPath: 'ordersApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://aswikamart.com:4000' }),
  endpoints: (builder) => ({
    getAllNeworders: builder.query({
      query: () => {
        return {
          url: "/admin/new_orders",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    getAllProcessingorders: builder.query({
      query: () => {
        return {
          url: "/admin/processing_orders",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    getAllClosedorders: builder.query({
      query: () => {
        return {
          url: "/admin/closed_orders",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    getAllCancelorders: builder.query({
      query: () => {
        return {
          url: "/admin/canceled_orders",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    changeStatusNeworders: builder.mutation({
      query: (data) => {
        return {
          url: "/admin/update_order_status",
          method: "POST",
          body:data
        }
      }
    }),
    getOrderDetailsByID: builder.query({
      query: (id) => {
        return {
          url: `/admin/order_details/${id}`,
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
    useGetAllNewordersQuery,
    useChangeStatusNewordersMutation,
    useGetOrderDetailsByIDQuery,
    useGetAllProcessingordersQuery,
    useGetAllClosedordersQuery,
    useGetAllCancelordersQuery
 } = ordersApi

