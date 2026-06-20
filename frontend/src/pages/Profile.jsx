import MainLayout from "../layouts/MainLayout";

const Profile = () => {

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <MainLayout>

      <div style={styles.page}>

        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>👤 User Profile</h2>
          <p style={styles.subtitle}>Account Information Overview</p>
        </div>

        {/* CARD */}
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
            <span style={styles.roleBadge}>
              {user?.role_id === 1 ? "Admin" :
               user?.role_id === 2 ? "Manager" :
               user?.role_id === 3 ? "Instructor" : "Student"}
            </span>
          </div>

          <div style={styles.row}>
            <span style={styles.label}>Status</span>
            <span style={styles.statusBadge}>Active</span>
          </div>

        </div>

      </div>

    </MainLayout>
  );
};

const styles = {

  page: {
    padding: "30px",
    background: "#f4f6f9",
    minHeight: "100vh"
  },

  header: {
    marginBottom: "20px"
  },

  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1f2d3d",
    marginBottom: "5px"
  },

  subtitle: {
    color: "#7b8a97",
    fontSize: "13px"
  },

  card: {
    background: "#ffffff",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    maxWidth: "520px",
    border: "1px solid #eef0f3"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    padding: "14px 0",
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

  statusBadge: {
    background: "#e8f5e9",
    color: "#2e7d32",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  }
};

export default Profile;