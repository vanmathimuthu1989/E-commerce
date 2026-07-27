import api from "./api";

export const getProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const getProductById = async (id: string) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const addProduct = async (
  formData: FormData
) => {

  const response = await api.post(
    "/products",
    formData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data"
      }
    }
  );

  return response.data;

};

export const updateProduct = async (
  id: string,
  data: FormData
) => {

  const response = await api.put(
    `/products/${id}`,
    data,
    {
      headers: {
        Authorization:
          `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data"
      }
    }
  );

  return response.data;

};

export const deleteProduct = async (id: string) => {

  const response = await api.delete(
    `/products/${id}`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    }
  );

  return response.data;

};

