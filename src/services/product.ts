import { token } from "./profile";

export const productApiUrl = `${process.env.NEXT_PUBLIC_API_URL}/products`;

export const fetchProducts = (...args: any) => fetch(...args, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
}).then((res) => res.json());
