import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://aswikamart.com:4000' }),
  endpoints: (builder) => ({
    getAllCategories: builder.query({
      query: () => {
        return {
          url: "/admin/getAllCategories/",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),
    getAllCategoriesClient: builder.query({
      query: () => {
        return {
          url: "/getAllCategoriesList",
          method: "GET"
        }
      }
    }),
    changeStatusById: builder.mutation({
        query: (data) => {
          return {
            url: `/admin/updateStatusCategory`,
            method: "POST",
            body:data,
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),
      categoryDetailsById: builder.query({ 
        query: (id) => {
          return {
            url: `/admin/getAdminCategoryDetailsById/${id}`,
            method: "GET",
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),
      addCategoryDetails: builder.mutation({
        query: (data) => {
          return {
            url: `/create_category`,
            method: "POST",
            body:data,
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),
      updateCategoryDetails: builder.mutation({
        query: (data) => {
          return {
            url: `/admin/updateCategory`,
            method: "POST",
            body:data,
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),
      deleteCategory: builder.mutation({
        query: (id) => {
          return {
            url: `/admin/deleteCategory/${id}`,
            method: "DELETE",
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),
  }),
})

export const { 
  useGetAllCategoriesQuery,
  useChangeStatusByIdMutation,
  useCategoryDetailsByIdQuery,
  useAddCategoryDetailsMutation,
  useLazyGetAllCategoriesQuery,
  useUpdateCategoryDetailsMutation,
  useDeleteCategoryMutation,
  useGetAllCategoriesClientQuery
 } = categoriesApi

