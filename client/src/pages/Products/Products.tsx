import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ui/ProductCard";
import Loader from "../../components/Loader";

function Products() {

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const data = await getProducts();

        setProducts(data);

      } catch (error) {

        setError("Failed to fetch products. Please try again later.");

      } finally {

        setLoading(false);

      }

    };


    fetchProducts();

  }, []);


  if (loading) {
    return <Loader />;
  }

  if(error){
    return (
        <h2 style={{textAlign:"center"}}>
            {error}
        </h2>
    );
   }

   

const filteredProducts = products.filter((product)=>{

  const searchMatch =
    product.name
    .toLowerCase()
    .includes(search.toLowerCase());


  const categoryMatch =
    category === "" ||
    product.category === category;


  const minMatch =
    minPrice === "" ||
    product.price >= Number(minPrice);


  const maxMatch =
    maxPrice === "" ||
    product.price <= Number(maxPrice);


  return (
    searchMatch &&
    categoryMatch &&
    minMatch &&
    maxMatch
  );

});

 return (
  <div
    style={{
      padding:"20px"
    }}
  >

    <h1>Products</h1>


    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      style={{
        width:"100%",
        height:"35px",
        padding:"5px 10px",
        marginBottom:"20px"
      }}
    />

    <div
style={{
 display:"flex",
 gap:"15px",
 marginBottom:"20px",
 flexWrap:"wrap"
}}
>


<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
style={{
padding:"8px"
}}
>

<option value="">
All Categories
</option>

<option value="Laptop">
Laptop
</option>

<option value="Mobile">
Mobile
</option>

<option value="Accessories">
Accessories
</option>

</select>



<input
type="number"
placeholder="Min Price"
value={minPrice}
onChange={(e)=>setMinPrice(e.target.value)}
style={{
padding:"8px",
width:"120px"
}}
/>



<input
type="number"
placeholder="Max Price"
value={maxPrice}
onChange={(e)=>setMaxPrice(e.target.value)}
style={{
padding:"8px",
width:"120px"
}}
/>


</div>


    <div
      style={{
        display:"grid",
        gridTemplateColumns:"repeat(3, 1fr)",
        gap:"25px"
      }}
    >

    {
      filteredProducts.map((product)=>(
        <ProductCard
          key={product._id}
          product={product}
        />
      ))
    }

    </div>


  </div>
);
}

export default Products;