import { useParams } from "react-router-dom";
import { products } from "../data/productos";


const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <div style={{ padding: "30px" }}>Producto no encontrado.</div>;
  }

  return (
    <div style={styles.container}>
      <img
        src={product.image}
        alt={product.title}
        style={styles.image}
        onError={(e) => {
          (e.target as HTMLImageElement).src = "https://via.placeholder.com/300x250?text=Producto";
        }}
      />

      <div style={styles.info}>
        <h1>{product.title}</h1>
        <p><strong>Descripción:</strong> {product.description}</p>
        <p><strong>Categoría:</strong> {product.categoria}</p>
        <p><strong>Precio:</strong> RD${product.price}</p>
        <p><strong>Stock disponible:</strong> {product.stock}</p>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: "30px",
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
  },
  image: {
    width: "320px",
    height: "280px",
    objectFit: "cover",
    borderRadius: "12px",
  },
  info: {
    maxWidth: "500px",
  },
};

export default ProductDetail;