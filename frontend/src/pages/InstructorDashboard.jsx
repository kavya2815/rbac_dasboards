import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import api from "../services/api";

const InstructorDashboard = () => {

  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard/instructor")
      .then(res => setData(res.data.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <MainLayout>

      <div style={styles.page}>

        <div style={styles.header}>
          <h2 style={styles.title}>📚 Instructor Dashboard</h2>
          <p style={styles.subtitle}>Session Monitoring & Login Analytics</p>
        </div>

        {/* ACTIVE SESSIONS */}
        <div style={styles.topGrid}>

          <div style={styles.cardBlue}>
            <h3 style={styles.cardTitle}>Active Sessions</h3>
            <p style={styles.bigNumber}>{data?.activeSessions}</p>
          </div>

        </div>

        {/* SESSION DETAILS */}
        <div style={styles.section}>

          <h3 style={styles.sectionTitle}>Session Details</h3>

          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th>Name</th>
                <th>Email</th>
                <th>Login Time</th>
                <th>Expires</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {data?.sessionList?.map((s, i) => (
                <tr key={i} style={styles.row}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.login_at}</td>
                  <td>{s.expires_at}</td>
                  <td>
                    <span style={s.is_active ? styles.active : styles.expired}>
                      {s.is_active ? "Active" : "Expired"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

        {/* LOGIN HISTORY */}
        <div style={styles.section}>

          <h3 style={styles.sectionTitle}>Recent Login History</h3>

          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th>Name</th>
                <th>Login</th>
                <th>Logout</th>
                <th>IP Address</th>
                <th>Device</th>
              </tr>
            </thead>

            <tbody>
              {data?.loginHistory?.map((l, i) => (
                <tr key={i} style={styles.row}>
                  <td>{l.name}</td>
                  <td>{l.login_time}</td>
                  <td>{l.logout_time || "-"}</td>
                  <td>{l.ip_address}</td>
                  <td style={styles.device}>{l.device_info}</td>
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
    padding: "30px",
    background: "#f4f6fb",
    minHeight: "100vh"
  },

  header: {
    marginBottom: "20px"
  },

  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1e2a3a"
  },

  subtitle: {
    fontSize: "13px",
    color: "#6b7a90"
  },

  topGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    marginBottom: "20px"
  },

  cardBlue: {
    background: "linear-gradient(135deg, #4f8cff, #6a5af9)",
    color: "#fff",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 18px rgba(79,140,255,0.25)",
    textAlign: "center"
  },

  cardTitle: {
    fontSize: "14px",
    opacity: 0.9
  },

  bigNumber: {
    fontSize: "30px",
    fontWeight: "700",
    marginTop: "10px"
  },

  section: {
    background: "#fff",
    padding: "20px",
    borderRadius: "14px",
    marginBottom: "20px",
    boxShadow: "0 4px 14px rgba(0,0,0,0.06)"
  },

  sectionTitle: {
    marginBottom: "12px",
    fontSize: "16px",
    fontWeight: "600",
    color: "#2c3e50"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px"
  },

  thead: {
    background: "#f1f5ff",
    color: "#2c3e50"
  },

  row: {
    borderBottom: "1px solid #eee"
  },

  active: {
    background: "#e8f5e9",
    color: "#2e7d32",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },

  expired: {
    background: "#ffebee",
    color: "#c62828",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600"
  },

  device: {
    maxWidth: "250px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  }
};

export default InstructorDashboard;