import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById,updateProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");


  useEffect(() => {

  const fetchProduct = async () => {

    try {

      const data = await getProductById(id!);

      setName(data.name);
      setPrice(data.price);
      setStock(data.stock);

    } catch(error) {

      console.log(error);

    }

  };


  fetchProduct();

}, [id]);

const handleUpdate = async () => {

  try {

    await updateProduct(id!, {
      name,
      price,
      stock
    });

    alert("Product updated successfully");

    navigate("/admin/products");

  } catch(error) {

    console.log(error);

    alert("Update failed");

  }

};


  return (

    <div style={{ padding: "20px" }}>

      <h1>Edit Product</h1>


      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />


      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br /><br />


      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <br /><br />


      <button onClick={handleUpdate}>
        Update Product
      </button>


    </div>

  );

}


export default EditProduct;