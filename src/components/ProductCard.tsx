import { Link } from "react-router-dom";
import type { Product } from "../types/Products";

interface Props {
    product: Product;
}

const Productcard = ({ product }: Props) =>{
    return(
       
     <div style={styles.card}>
         <img
            src={product.image}
            alt={product.title}
            style={styles.image}
            onError={(e) =>{
                (e.target as HTMLImageElement).src="https://via.placeholder.com/150x150?text"
            }}

         />
        <h3>{product.title}</h3>
        <h6>{product.description}</h6>
        <h6>stock: {product.stock}</h6>
        <Link to={`/product/${product.id}`} style={styles.button}>
        ver detalles
        </Link>
    </div>    
    );
};

export default Productcard

const styles: Record<string, React.CSSProperties> = {
    card: {
        border: "1px solid #03a1a7",
        borderRadius: "12px",
        padding: "16px",
        width: "250px",
        boxShadow: "0 2px 8px rgba(255, 254, 254, 0.33)",
        backgroundColor: "#1a1a1a",
        color: "#ffffff"
    },
    image: {
        width: "100%",
        height: "160px",
        objectFit: "cover",
        borderRadius: "8px",
    },
    button: {
        display: "inline-block",
        marginTop: "10px",
        padding: "10px 14px",
        backgroundColor: "#e63946",
        color: "#ffffff",
        textDecoration: "none",
        borderRadius: "8px"
    }
}

