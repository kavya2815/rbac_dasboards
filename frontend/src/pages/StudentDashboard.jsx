import MainLayout from "../layouts/MainLayout";

const StudentDashboard = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <MainLayout>

      <div style={styles.page}>

        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>🎓 Student Dashboard</h2>
          <p style={styles.subtitle}>Personal Account Overview</p>
        </div>

        {/* PROFILE CARD */}
        <div style={styles.card}>

          <div style={styles.row}>
            <span style={styles.label}>Name</span>
            <span style={styles.value}>{user?.name}</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Email</span>
            <span style={styles.value}>{user?.email}</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Role</span>
            <span style={styles.roleBadge}>Admin</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Status</span>
            <span style={styles.activeBadge}>Active</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Last Login</span>
            <span style={styles.value}>{user?.last_login}</span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Session Active</span>
            <span style={user?.session_active ? styles.activeBadge : styles.inactiveBadge}>
              {user?.session_active ? "Yes" : "No"}
            </span>
          </div>

        </div>

      </div>

    </MainLayout>
  );
};

const styles = {

  page: {
    padding: "25px",
    background: "#f4f6fb",
    minHeight: "100vh"
  },

  header: {
    marginBottom: "18px",
    textAlign: "left"
  },

  title: {
    fontSize: "20px",   // ✅ reduced size as you asked
    fontWeight: "700",
    color: "#1e2a3a",
    marginBottom: "3px"
  },

  subtitle: {
    fontSize: "13px",
    color: "#6b7a90"
  },

  card: {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "14px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
    maxWidth: "600px"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #f0f0f0"
  },

  label: {
    fontWeight: "600",
    color: "#5a6b7b"
  },

  value: {
    color: "#2c3e50"
  },

  roleBadge: {
    background: "#e3f2fd",
    color: "#1976d2",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },

  activeBadge: {
    background: "#e8f5e9",
    color: "#2e7d32",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },

  inactiveBadge: {
    background: "#ffebee",
    color: "#c62828",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  }
};

export default StudentDashboard;