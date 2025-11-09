// Need to use the React-specific entry point to import createApi
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Define a service using a base URL and expected endpoints
export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://aswikamart.com:4000' }),
  endpoints: (builder) => ({
    getAllProducts: builder.query({
      query: () => {
        return {
          url: "/admin/getAllProducts",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
    getProductDetailsById: builder.query({
      query: ({id,unitId}) => {
        return {
          url: `/Admin/getProductDetailsById/product/${id}/unit/${unitId}`,
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
    getAllProductGsts: builder.query({
      query: () => {
        return {
          url: `client/getAllProductGsts`,
          method: "GET"
        }
      } 
    }),
    getAllProductUnits: builder.query({
      query: () => {
        return {
          url: `/admin/getAllUnits`,
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
    addProductDetails: builder.mutation({
      query: (data) => {
        return {
          url: `/create_product`,
          method: "POST",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
    getAllProductBrands: builder.query({
      query: () => {
        return {
          url: `/client/getproductBrands`,
          method: "GET"
        }
      } 
    }),
    updateProductStatus: builder.mutation({
      query: (data) => {
        return {
          url: `/updateStatusProduct`,
          method: "PUT",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
    updateProductDetails: builder.mutation({
      query: (data) => {
        return {
          url: `/admin/updateProductWithUnitDetails`,
          method: "PUT",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
    deleteProductUnitDetails: builder.mutation({
        query: ({id,unitId}) => {
          return {
            url: `/admin/deleteProductUnitDetails/${id}/${unitId}`,
            method: "DELETE",
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),
      getAllJustProducts: builder.query({
      query: () => {
        return {
          url: "/client/getAllProducts",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
     addProductUnitDetails: builder.mutation({
      query: (data) => {
        return {
          url: `/createProductUnit`,
          method: "POST",
          body:data,
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      } 
    }),
  }),
})

// Export hooks for usage in functional components, which are
// auto-generated based on the defined endpoints
export const { 
  useGetAllProductsQuery,
  useLazyGetAllProductsQuery,
  useGetProductDetailsByIdQuery,
  useGetAllProductGstsQuery,
  useGetAllProductUnitsQuery,
  useAddProductDetailsMutation,
  useGetAllProductBrandsQuery,
  useUpdateProductStatusMutation,
  useUpdateProductDetailsMutation,
  useDeleteProductUnitDetailsMutation,
  useGetAllJustProductsQuery,
  useAddProductUnitDetailsMutation
 } = productsApi

