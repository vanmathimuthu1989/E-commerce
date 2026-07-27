import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById,updateProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../../components/layout/AdminNavbar";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [description, setDescription] = useState("");
const [category, setCategory] = useState("");
const [image, setImage] = useState<File | null>(null);


  useEffect(() => {

  const fetchProduct = async () => {

    try {

      const data = await getProductById(id!);

      setName(data.name);
      setDescription(data.description);
      setPrice(data.price);
      setCategory(data.category);
      setStock(data.stock);

    } catch(error) {

      console.log(error);

    }

  };


  fetchProduct();

}, [id]);

const handleUpdate = async () => {

  try {

    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("stock", stock);


    if(image){
      formData.append("image", image);
    }


    await updateProduct(
      id!,
      formData
    );


    alert("Product updated successfully");

    navigate("/admin/products");


  } catch(error:any) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Update failed"
    );

  }

};


  return (

    <div style={{ padding: "20px" }}>

      <AdminNavbar />

      <h1>Edit Product</h1>


      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

        <textarea   
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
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
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />    

        <br /><br />


      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        onChange={(e)=>
        setImage(
        e.target.files ? e.target.files[0] : null
        )
        }
        />

        <br/><br/>


      <button onClick={handleUpdate}>
        Update Product
      </button>


    </div>

  );

}


export default EditProduct;