import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Button from '@mui/material/Button';

function Menu() {
    const [selectedMenu, setSelectedMenu] = useState(0);

    const handleMenuClick = (index) => {
        setSelectedMenu(index);
    };

    const handleLogout = () => {
        axios.post("http://localhost:8080/logout", {}, { withCredentials: true })
            .then(() => {
                window.location.href = "http://localhost:5173"; // landing page
            });
    };

    const menuClass = "menu";
    const activeMenuClass = "menu selected";

    return (
        <div className="menu-container">
            <img src="/logo.png" style={{ width: "50px" }} />

            <div className="menus">
                <ul>
                    <li>
                        <Link to="/" onClick={() => handleMenuClick(0)} style={{ textDecoration: "none" }}>
                            <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>Dashboard</p>
                        </Link>
                    </li>
                    <li>
                        <Link to="/orders" onClick={() => handleMenuClick(1)} style={{ textDecoration: "none" }}>
                            <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>Orders</p>
                        </Link>
                    </li>
                    <li>
                        <Link to="/holdings" onClick={() => handleMenuClick(2)} style={{ textDecoration: "none" }}>
                            <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>Holdings</p>
                        </Link>
                    </li>
                    <li>
                        <Link to="/positions" onClick={() => handleMenuClick(3)} style={{ textDecoration: "none" }}>
                            <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>Positions</p>
                        </Link>
                    </li>
                    <li>
                        <Link to="/funds" onClick={() => handleMenuClick(4)} style={{ textDecoration: "none" }}>
                            <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>Funds</p>
                        </Link>
                    </li>
                    <li>
                        <Link to="/apps" onClick={() => handleMenuClick(6)} style={{ textDecoration: "none" }}>
                            <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>Apps</p>
                        </Link>
                    </li>
                </ul>

                <hr />


                <div style={{ margin: "5px" }}>
                    <Button variant="text" onClick={handleLogout}>Logout</Button>
                </div>

            </div>
        </div>
    );
};

export default Menu;