import "../styles/navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div className="navbar">

            <h2>RBAC Authentication System</h2>

            <div className="nav-right">

                <span>Welcome</span>

                <button
                className="logout-btn"
                onClick={logout}
                >
                    Logout
                </button>

            </div>

        </div>

    );

};

export default Navbar;