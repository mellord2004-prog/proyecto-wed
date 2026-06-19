type Props = {
  title: string;
  value: number | string;
};

const Dashboardcard = ({ title, value }: Props) => {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p style={styles.value}>{value}</p>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#f5f5f5",
    minWidth: "150px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
  value: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#333",
  },
};

export default Dashboardcard;