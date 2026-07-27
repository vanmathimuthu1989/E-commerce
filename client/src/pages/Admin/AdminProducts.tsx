import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../services/productService";
import { Link } from "react-router-dom";

function AdminProducts() {

  const [products, setProducts] = useState<any[]>([]);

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

    setProducts(
      products.filter(
        (product) => product._id !== id
      )
    );

  } catch(error) {

    console.log(error);

    alert("Delete failed");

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

      {products.map((product: any) => (

        <div
          key={product._id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px"
          }}
        >

          <h3>{product.name}</h3>

          <p>Price: ₹{product.price}</p>

          <Link to={`/admin/edit-product/${product._id}`}>
            <button>Edit</button>
          </Link>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => handleDelete(product._id)}
          >
            Delete
          </button>

        </div>

      ))}

    </div>

  );

}

export default AdminProducts;