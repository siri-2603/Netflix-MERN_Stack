import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({baseUrl:''})

export const apiSlice = createApi({
reducerPath:'api',
tagTypes: ['User', 'List'],
baseQuery,
endpoints:(builder)=>({})
});