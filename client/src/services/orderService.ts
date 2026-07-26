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