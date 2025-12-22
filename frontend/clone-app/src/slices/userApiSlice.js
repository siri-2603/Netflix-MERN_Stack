import { apiSlice } from "./apiSlice.js";

const USER_URL = '/api/user';

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints:(builder)=>({
    
    login:builder.mutation({
      query:(data)=>({
        url:`${USER_URL}/auth`,
        method:'POST',
        body:data
      })
    }),
    
    logout:builder.mutation({
      query:()=>({
        url:`${USER_URL}/logout`,
        method:'POST'
      })
    }),

    register:builder.mutation({
      query:(data)=>({
        url:`${USER_URL}/`,
        method:'POST',
        body:data
      })
    }),

    update:builder.mutation({
      query:(data)=>({
        url:`${USER_URL}/profile`,
        method:'PUT',
        body:data
      }),
      invalidatesTags: ['User']
    }),

    getProfile:builder.query({
      query:()=>({
        url:`${USER_URL}/profile`,
        method:'GET'
      }),
      providesTags:['User']
    })
    
  })
});

export const {
  useLoginMutation,
  useLogoutMutation,useRegisterMutation,useUpdateMutation,useGetProfileQuery
} = userApiSlice ;