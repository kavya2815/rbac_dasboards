import { Link } from "react-router-dom";

const Sidebar = () => {
  const role = Number(localStorage.getItem("role"));

  return (
    <div style={styles.sidebar}>

      <h2 style={{ color: "white", marginBottom: "20px" }}>
        RBAC System
      </h2>

      <Link to="/profile" style={styles.link}>👤 Profile</Link>

      {role === 1 && (
        <>
          <Link to="/admin" style={styles.link}>👑 Admin</Link>
          <Link to="/manager" style={styles.link}>👥 Manager</Link>
          <Link to="/instructor" style={styles.link}>📚 Instructor</Link>
          <Link to="/student" style={styles.link}>🎓 Student</Link>
        </>
      )}

      {role === 2 && <Link to="/manager" style={styles.link}>👥 Manager</Link>}
      {role === 3 && <Link to="/instructor" style={styles.link}>📚 Instructor</Link>}
      {role === 4 && <Link to="/student" style={styles.link}>🎓 Student</Link>}

    </div>
  );
};

const styles = {
  sidebar: {
    width: "240px",
    height: "100vh",
    background: "linear-gradient(180deg,#1e3c72,#2a5298)",
    position: "fixed",
    padding: "20px",
    color: "white"
  },

  link: {
    display: "block",
    color: "white",
    textDecoration: "none",
    padding: "10px 0",
    fontSize: "15px"
  }
};

export default Sidebar;