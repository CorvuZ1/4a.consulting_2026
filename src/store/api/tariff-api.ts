import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const tariffApi = createApi({
  reducerPath: "tariffApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/" }),
  tagTypes: ["tariff"],
  endpoints: (build) => ({
    sendSelectedTariff: build.mutation({
      query(body: { agreement: boolean; tariff: string }) {
        return {
          url: `/`,
          method: "POST",
          body,
        };
      },
    }),
  }),
});

export const { useSendSelectedTariffMutation } = tariffApi;
