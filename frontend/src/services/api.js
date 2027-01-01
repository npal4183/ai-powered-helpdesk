import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_API_BASE_URL,
        credentials: "include"
    }),
    tagTypes: ["User", "Ticket"],
    endpoints: (builder) => ({
        getHealth: builder.query({
            query: ()=> "/api/health",
        })
    })
});


export const { useGetHealthQuery } = api;