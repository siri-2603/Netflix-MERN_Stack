import { apiSlice } from "./apiSlice";

const BASE_URL = '/api/list';

const listApiSlice = apiSlice.injectEndpoints({
  endpoints:(builder)=>({
    
    getList: builder.query({
      query:()=>({
        url: `${BASE_URL}/`,
        method: "GET"
    }),
    providesTags: ['List'],
    }),

    addToList: builder.mutation({
      query:(data)=>({
        url:`${BASE_URL}/add`,
        method: "POST",
        body: data
      }),
      invalidatesTags: ['List'],
    }),

    deleteFromList: builder.mutation({
      query:(data)=>({
        url:`${BASE_URL}/remove`,
        method:'POST',
        body: data
      }),
      invalidatesTags: ['List'],
    })

  })
});

export const {useAddToListMutation,useGetListQuery,useDeleteFromListMutation} = listApiSlice