import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

const ManagerDashboard = () => {

  const [data, setData] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role_id: 1
  });

  useEffect(() => {
    api.get("/dashboard/manager")
      .then(res => setData(res.data.data))
      .catch(err => console.log(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await api.post("/auth/register", form);
      alert("User created successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating user");
    }
  };

  return (
    <MainLayout>

      <div style={styles.page}>

        {/* HEADER */}
        <div style={styles.header}>
          <h2 style={styles.title}>👥 Manager Dashboard</h2>
          <p style={styles.subtitle}>User & Role Management Panel</p>
        </div>

        {/* STATS */}
        <div style={styles.grid}>

          <div style={styles.card}>
            <h3>Total Users</h3>
            <p>{data?.totalUsers}</p>
          </div>

          <div style={styles.card}>
            <h3>Active Users</h3>
            <p>{data?.activeUsers}</p>
          </div>

          <div style={styles.card}>
            <h3>Roles</h3>
            <p>4</p>
          </div>

        </div>

        {/* ROLE SUMMARY */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Role Summary</h3>

          <table style={styles.table}>
            <thead>
              <tr>
                <th>Role</th>
                <th>Total Users</th>
              </tr>
            </thead>
            <tbody>
              {data?.roleSummary?.map((r, i) => (
                <tr key={i}>
                  <td>{r.role_name}</td>
                  <td>{r.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* USER LIST */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>User List</h3>

          <table style={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {data?.userList?.map((u, i) => (
                <tr key={i}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role_name}</td>
                  <td>{u.account_status}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* ADD USER */}
        <div style={styles.section}>

          <h3 style={styles.sectionTitle}>Add New User</h3>

          <div style={styles.form}>

            <input
              name="name"
              placeholder="Name"
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              style={styles.input}
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              style={styles.input}
            />

            <button onClick={handleSubmit} style={styles.button}>
              Add User
            </button>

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
    color: "#1f2d3d"
  },

  subtitle: {
    color: "#7b8a97",
    fontSize: "13px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "20px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  section: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  sectionTitle: {
    marginBottom: "10px",
    color: "#2c3e50"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  form: {
    display: "flex",
    gap: "10px",
    marginTop: "10px"
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ddd",
    flex: 1
  },

  button: {
    padding: "10px 15px",
    background: "#667eea",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};

export default ManagerDashboard;