import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService";
import { Link } from "react-router-dom";
import AdminNavbar from "../../components/layout/AdminNavbar";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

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

const exportToExcel = () => {

  const excelData = filteredProducts.map((product: any) => ({
    Name: product.name,
    Description: product.description,
    Price: product.price,
    Category: product.category,
    Stock: product.stock,
  }));

  const worksheet = XLSX.utils.json_to_sheet(excelData);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Products"
  );

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const data = new Blob(
    [excelBuffer],
    {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }
  );

  saveAs(data, "Products.xlsx");

};
  return (

    <div 
    className="theme-page"
    style={{ padding: "20px" }}>
      <AdminNavbar />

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
  <h1
    style={{
      margin: 0,
    }}
  >
    Manage Products
  </h1>

  <Link to="/admin/add-product">
    <button
      className="theme-card"
      style={{
        padding: "20px",
        background: "#1976d2",
        color: "white",
        border: "none",
        borderRadius: "8px",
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
  <button
    onClick={exportToExcel}
    style={{
      padding: "10px 20px",
      background: "#28a745",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
    }}
  >
    📄 Export Excel
  </button>

  <div />
</div>
      
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "15px",
  }}
>
  <input
    type="text"
    placeholder="🔍 Search Product..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "320px",
      maxWidth: "100%",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
    }}
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    style={{
      width: "180px",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
    }}
  >
    {categories.map((cat) => (
      <option key={cat} value={cat}>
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