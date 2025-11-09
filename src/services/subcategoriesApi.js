import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const subcategoriesApi = createApi({
  reducerPath: 'subcategoriesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://aswikamart.com:4000' }),
  endpoints: (builder) => ({
    getAllSubCategories: builder.query({
      query: () => {
        return {
          url: "/admin/getAllSubCategories/",
          method: "GET",
          headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
        }
      }
    }),

    getAllSubCategoriesForClient: builder.query({
      query: () => {
        return {
          url: "/client/getAllSubCategories",
          method: "GET"
        }
      }
    }),

    changeSubcategoryStatusById: builder.mutation({
        query: (data) => {
          return {
            url: `/admin/updateStatusSubCategory`,
            method: "PUT",
            body:data,
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),

    subcategoryDetailsById: builder.query({ 
        query: (id) => {
          return {
            url: `/admin/getAdminSubCategoryDetailsById/${id}`,
            method: "GET",
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),

    addSubCategoryDetails: builder.mutation({
        query: (data) => {
          return {
            url: `/create_subcategory`,
            method: "POST",
            body:data,
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),

    updateSubCategoryDetails: builder.mutation({
        query: (data) => {
          return {
            url: `/admin/updateSubCategory`,
            method: "PUT",
            body:data,
            headers:{
                'Authorization':`Bearer ${window.localStorage.getItem("token")}`
              }
          }
        }
      }),

    deleteSubCategory: builder.mutation({
        query: (id) => {
          return {
            url: `/admin/deleteSubCategory/${id}`,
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
  useGetAllSubCategoriesQuery,
  useChangeSubcategoryStatusByIdMutation,
  useSubcategoryDetailsByIdQuery,
  useAddSubCategoryDetailsMutation,
  useLazyGetAllSubCategoriesQuery,
  useUpdateSubCategoryDetailsMutation,
  useDeleteSubCategoryMutation,
  useGetAllSubCategoriesForClientQuery
 } = subcategoriesApi

