import api from "./api";


export const placeOrder = async () => {

  const response = await api.post(
    "/orders",
    {},
    {
      headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`
      }
    }
  );


  return response.data;

};

export const getMyOrders = async () => {

  const response = await api.get(
    "/orders",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;

};

export const getAllOrders = async () => {

  const response = await api.get(
    "/orders/admin",
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;

};

export const updateOrderStatus = async (
  id: string,
  status: string
) => {

  const response = await api.put(
    `/orders/${id}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;

};