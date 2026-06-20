import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const MainLayout = ({ children }) => {
  return (
    <div style={styles.wrapper}>

      <Sidebar />

      <div style={styles.main}>

        <Navbar />

        <div style={styles.content}>
          {children}
        </div>

      </div>

    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#f4f6f9"
  },

  main: {
    flex: 1,
    marginLeft: "240px",
    display: "flex",
    flexDirection: "column"
  },

  content: {
    padding: "20px"
  }
};

export default MainLayout;