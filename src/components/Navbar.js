import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#14532d",
        padding: "16px",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
      }}
    >
      <Link style={styles.link} to="/dashboard">
        Dashboard
      </Link>

      <Link style={styles.link} to="/create">
        Donate
      </Link>

      <Link style={styles.link} to="/donations">
        Food List
      </Link>

      <Link style={styles.link} to="/impact">
        Impact
      </Link>
    </nav>
  );
}

const styles = {
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "17px"
  }
};

export default Navbar;