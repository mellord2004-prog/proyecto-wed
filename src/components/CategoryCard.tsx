import { Link } from "react-router-dom";

interface props {
    name: string
}

const CategoryCard =({name}: props) => {
    return (
        <Link to={`/category/${name}`} style={Styles.link}>
            <h2 style={Styles.title}>{name.toLocaleUpperCase()}</h2>
            <h5> ver productos de la categoria </h5>
        </Link>
    )
};

const Styles: Record<string, React.CSSProperties> = {
    card: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",   
        padding: "20px",
        backgroundColor: "#1d1818",
        color: "#ffffff",
        textDecoration: "none",
        borderRadius  : "13px",
        boxShadow: "0 4px 8px rgba(236, 224, 224, 0.2)",
    },
        title: {
            marginBottom:"11px"
        }
    };
    export default CategoryCard;
    