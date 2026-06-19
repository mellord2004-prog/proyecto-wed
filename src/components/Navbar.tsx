import { Link } from "react-router-dom";
import "../NavBar.css"

 const NavBar = () => {
  return (
    <nav style={Styles.nav}>
      <h2 style={Styles.logo}>Mello_Scooters</h2>
      <div style={Styles.links}>
        <Link to="/" style={Styles.link}>Inicio</Link>
        <Link to="/dashboard" style={Styles.link}>Dashboard</Link>
        <Link to="/products/pasolas" style={Styles.link}>Productos</Link>
      </div>
    </nav>
  );
};

const Styles: Record<string, React.CSSProperties> = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#5e12eb",
    color: "#ffffff",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
  link: {
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default NavBar;