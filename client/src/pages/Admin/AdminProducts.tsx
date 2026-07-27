import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService";
import { Link } from "react-router-dom";

function AdminProducts() {

  const [products, setProducts] = useState<any[]>([]);
  const thStyle: CSSProperties = {
  border: "1px solid #ddd",
  padding: "12px",
  background: "#f2f2f2",
  textAlign: "center"
};


const tdStyle: CSSProperties = {
  border: "1px solid #ddd",
  padding: "12px",
  textAlign: "center"
};

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const data = await getProducts();

        setProducts(data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProducts();

  }, []);

  const handleDelete = async (id: string) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );


  if (!confirmDelete) return;


  try {

    await deleteProduct(id);

    alert("Product deleted successfully");


    setProducts((prevProducts) =>
      prevProducts.filter(
        (product) => product._id !== id
      )
    );


  } catch (error:any) {

    console.log(error);

    alert(
      error.response?.data?.message || 
      "Delete failed"
    );

  }

};

  return (

    <div style={{ padding: "20px" }}>

      <h1>Manage Products</h1>
      <Link to="/admin/add-product">
        <button>Add Product</button>
      </Link>

<hr />

      <hr />
      

      <table
style={{
  width:"100%",
  borderCollapse:"collapse",
  marginTop:"20px"
}}
>

<thead>

<tr>

<th style={thStyle}>Image</th>
<th style={thStyle}>Name</th>
<th style={thStyle}>Price</th>
<th style={thStyle}>Category</th>
<th style={thStyle}>Actions</th>

</tr>

</thead>


<tbody>

{
products.map((product:any)=>(

<tr key={product._id}>


<td style={tdStyle}>

<img
src={`http://localhost:5000/uploads/${product.image}`}
alt={product.name}
width="80"
height="80"
style={{
objectFit:"cover",
borderRadius:"8px"
}}
/>

</td>


<td style={tdStyle}>
{product.name}
</td>


<td style={tdStyle}>
₹{product.price}
</td>


<td style={tdStyle}>
{product.category}
</td>


<td style={tdStyle}>


<Link
to={`/admin/edit-product/${product._id}`}
>

<button>
Edit
</button>

</Link>


<button
style={{
marginLeft:"10px",
background:"red",
color:"white"
}}
onClick={()=>handleDelete(product._id)}
>
Delete
</button>


</td>


</tr>


))
}

</tbody>


</table>

    </div>

  );

}

export default AdminProducts;