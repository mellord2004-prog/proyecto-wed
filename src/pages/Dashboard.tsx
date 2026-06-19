import DashboardCard from "../components/DashboardCard";
import { products } from "../data/productos";
import { sales } from "../data/sales";
import { getTotalProducts, getTotalSales, getTotalStock } from "../utils/helpers";

const Dashboard = () => {
  const totalProducts = getTotalProducts(products);
  const totalStock = getTotalStock(products);
  const totalSales = getTotalSales(sales);

  return (
    <div style={styles.container}>
      <h1>Dashboard</h1>
      <p>Resumen general del sistema</p>

      <div style={styles.grid}>
        <DashboardCard title="Total de productos" value={totalProducts} />
        <DashboardCard title="Stock disponible" value={totalStock} />
        <DashboardCard title="Ventas totales" value={`RD$${totalSales}`} />
        <DashboardCard title="Categorías" value={3} />
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Ventas registradas</h2>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Total</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.id}</td>
                <td>{sale.productName}</td>
                <td>{sale.quantity}</td>
                <td>RD${sale.total}</td>
                <td>{sale.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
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
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

export default Dashboard;
