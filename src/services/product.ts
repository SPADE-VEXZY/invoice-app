import useTokenStore from "@/stores/useAccountStore";

export const productApiUrl = `${process.env.NEXT_PUBLIC_API_URL}/products`;
export const profileApiUrl = `${process.env.NEXT_PUBLIC_API_URL}/user-profile`;

export const fetchProducts = (...args: any) =>
  fetch(...args, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${useTokenStore.getState().token}`,
    },
  }).then((res) => res.json());

export const storeProduct = (payload: any) =>
  fetch(productApiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${useTokenStore.getState().token}`,
    },
    body: JSON.stringify(payload),
  });

export const deleteProduct = (id: number) =>
  fetch(`${productApiUrl}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${useTokenStore.getState().token}`,
      Accept: "application/json",
    },
  });

export const updateProduct = (id: any, payload: any) => {
  return fetch(`${productApiUrl}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${useTokenStore.getState().token}`,
    },
    body: JSON.stringify(payload),
  })
}
