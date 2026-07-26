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