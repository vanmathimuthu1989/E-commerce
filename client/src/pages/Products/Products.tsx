import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ui/ProductCard";

function Products() {

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const data = await getProducts();

        setProducts(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    };


    fetchProducts();

  }, []);


  if (loading) {
    return <h2>Loading Products...</h2>;
  }


  return (

    <div>

      <h1>Products</h1>


      {products.length === 0 ? (

        <p>No Products Found</p>

      ) : (

        products.map((product) => (
  <ProductCard
    key={product._id}
    product={product}
  />
))

      )}

    </div>

  );
}

export default Products;