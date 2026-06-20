import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";
import RolePieChart from "../components/RolePieChart";

const AdminDashboard = () => {

  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard/admin")
      .then(res => setData(res.data.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <MainLayout>

      <div style={styles.page}>

        <h2 style={styles.title}>👑 Admin Dashboard</h2>

        {/* TOP CARDS */}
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
            <h3>Total Logins</h3>
            <p>{data?.totalLogins}</p>
          </div>

          <div style={styles.card}>
            <h3>Total Roles</h3>
            <p>{data?.totalRoles}</p>
          </div>

        </div>

        {/* PIE CHART SECTION */}
        <div style={styles.chartBox}>

          <h3 style={{ marginBottom: 15 }}>Users Distribution</h3>

          <div style={styles.chartCenter}>
            <RolePieChart data={data?.usersByRole} />
          </div>

        </div>

        {/* RECENT LOGINS TABLE */}
        <div style={styles.tableBox}>

          <h3 style={{ marginBottom: 10 }}>Recent Login History</h3>

          <table style={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Login Time</th>
              </tr>
            </thead>

            <tbody>
              {data?.recentLogins?.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.login_time}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>

    </MainLayout>
  );
};

const styles = {

  page: {
    padding: "20px",
    background: "#f4f6f9",
    minHeight: "100vh"
  },

  title: {
    marginBottom: "20px",
    color: "#2c3e50"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px",
    marginBottom: "20px"
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  chartBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  chartCenter: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  tableBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  }
};

export default AdminDashboard;