import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/layout/AdminNavbar";

function AdminProducts() {

  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState(""); 
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category]);
  
  const thStyle: CSSProperties = {
  background: "#1976d2",
  color: "white",
  padding: "14px",
  textAlign: "center",
};


const tdStyle: CSSProperties = {
  padding: "14px",
  borderBottom: "1px solid #eee",
  textAlign: "center",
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

const filteredProducts = products.filter((product: any) => {

  const matchesSearch =
    product.name
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesCategory =
    category === "All" ||
    product.category === category;

  return matchesSearch && matchesCategory;

});

const indexOfLastProduct = currentPage * productsPerPage;

const indexOfFirstProduct =
  indexOfLastProduct - productsPerPage;

const currentProducts =
  filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

const totalPages = Math.ceil(
  filteredProducts.length / productsPerPage
);

const categories = [
  "All",
  ...new Set(products.map((product: any) => product.category)),
];
  return (

    <div style={{ padding: "20px" }}>
      <AdminNavbar />

      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  }}
>
  <h1>Manage Products</h1>

  <Link to="/admin/add-product">
    <button
      style={{
        background: "#1976d2",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      + Add Product
    </button>
  </Link>
</div>

<hr />

      <hr />
      
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "10px",
  }}
>

  <input
    type="text"
    placeholder="🔍 Search Product..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      padding: "10px",
      width: "300px",
      maxWidth: "100%",
      borderRadius: "8px",
      border: "1px solid #ccc",
    }}
  />

  <select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  style={{
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minWidth: "180px",
  }}
>
  {categories.map((cat) => (
    <option
      key={cat}
      value={cat}
    >
      {cat}
    </option>
  ))}
</select>

</div>
      <table
style={{
  width: "100%",
  borderCollapse: "collapse",
  background: "#fff",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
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
currentProducts.map((product:any)=>(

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

<button
  style={{
    background: "#4caf50",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  Edit
</button>

</Link>


<button
  style={{
    marginLeft: "10px",
    background: "#d32f2f",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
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

<div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "25px",
    gap: "10px",
    flexWrap: "wrap",
  }}
>

  <button
    disabled={currentPage === 1}
    onClick={() =>
      setCurrentPage(currentPage - 1)
    }
  >
    ◀ Previous
  </button>

  <span>
    Page {currentPage} of {totalPages || 1}
  </span>

  <button
    disabled={currentPage === totalPages || totalPages === 0}
    onClick={() =>
      setCurrentPage(currentPage + 1)
    }
  >
    Next ▶
  </button>

</div>

    </div>

  );

}

export default AdminProducts;