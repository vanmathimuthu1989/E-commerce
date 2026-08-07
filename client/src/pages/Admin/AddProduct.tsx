import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../../services/productService";
import AdminNavbar from "../../components/layout/AdminNavbar";
import { toast } from "react-toastify";

function AddProduct() {
    const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = async (
  e: React.FormEvent
) => {

  e.preventDefault();
  if(!name || !price || !category || !stock || !image){

  toast.error ("Please fill all fields and select image");

  return;

}

  try {

    const formData = new FormData();

    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("stock", stock);
    if (image) {
      formData.append("image", image);
    }

    await addProduct(formData);

    toast.success("Product added successfully");

    navigate("/admin/products");

  } catch (error: any) {

    console.log(error);

    toast.error(
      error.response?.data?.message || "Failed to add product"
    );

  }

};

  return (

<div
style={{
  padding:"30px",
  maxWidth:"500px",
  margin:"auto",
  background:"#fff",
  borderRadius:"15px",
  boxShadow:"0 5px 15px rgba(0,0,0,0.15)"
}}
>
  <AdminNavbar />

<h1 style={{textAlign:"center"}}>
  Add Product
</h1>


<form onSubmit={handleSubmit}>


<input
style={inputStyle}
type="text"
placeholder="Product Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>



<textarea
style={inputStyle}
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>



<input
style={inputStyle}
type="number"
placeholder="Price"
value={price}
onChange={(e)=>setPrice(e.target.value)}
/>



<input
style={inputStyle}
type="text"
placeholder="Category"
value={category}
onChange={(e)=>setCategory(e.target.value)}
/>



<input
style={inputStyle}
type="number"
placeholder="Stock"
value={stock}
onChange={(e)=>setStock(e.target.value)}
/>



<input
style={inputStyle}
type="file"
onChange={(e)=>
 setImage(
   e.target.files ? e.target.files[0] : null
 )
}
/>



<button
style={buttonStyle}
type="submit"
>
Add Product
</button>


</form>


</div>

);

}

const inputStyle = {

width:"100%",
padding:"12px",
marginBottom:"15px",
border:"1px solid #ccc",
borderRadius:"8px",
boxSizing:"border-box" as const

};


const buttonStyle = {

width:"100%",
padding:"12px",
background:"#1976d2",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer",
fontSize:"16px"

};

export default AddProduct;