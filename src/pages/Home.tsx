import CategoryCard from "../components/CategoryCard";
import { products } from "../data/productos";
import { getCategoria } from "../utils/helpers";

const Home = () => {
    const categories = getCategoria (products);

    return (
        <div style={styles.container}>
            <h1>Menu principal</h1>
            <p> seleccione una categoria para ver sus productos </p>

            <div style={styles.grid}>
            {categories.map((category) =>(
                <CategoryCard key={category} name={category} />
            ))}
            </div>
        </div>
    );  
};

const styles: Record<string, React.CSSProperties> = {
    container: {
        padding: "30px",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-Fit, minmax(220px, 1fr))",
        gap: "20px",
        marginTop: "20px",
        color: "#087ac5"
    },
}

export default Home
