import api from "./api";


export const addToCart = async (productId: string) => {

  const response = await api.post(
    "/cart",
    {
      productId,
      quantity: 1
    },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;
};

export const getCart = async () => {

  const response = await api.get(
    "/cart",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;

};

export const removeFromCart = async (productId: string) => {

  const response = await api.delete(
    `/cart/${productId}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;

};

export const updateCartQuantity = async (
  productId: string,
  quantity: number
) => {

  const response = await api.put(
    `/cart/${productId}`,
    {
      quantity
    },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;
};