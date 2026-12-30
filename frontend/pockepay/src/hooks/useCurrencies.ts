// import { useAuth } from "@clerk/react";
// import { useQuery } from "@tanstack/react-query";
// import { getCurrencies } from "../adapters/api";

// export const useCurrencies = () => {
//   const { getToken } = useAuth();

//   return useQuery({
//     queryKey: ["currencies"],
//     staleTime: Infinity,
//     queryFn: async () => {
//       const token = await getToken();
//       if (!token) throw new Error("Not signed in");
//       return getCurrencies({ token });
//     },
//   });
// };
