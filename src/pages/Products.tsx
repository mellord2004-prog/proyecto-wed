import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/productos";

const Products = () => {
  const { category } = useParams();

  const filteredProducts = products.filter(
    (product) => product.categoria === category
  );

  return (
    <div style={styles.container}>
      <h1>Productos de: {category}</h1>

      <div style={styles.grid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No hay productos en esta categoria.</p>
        )}
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "30px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    marginTop: "20px",
  },
};

export default Products;