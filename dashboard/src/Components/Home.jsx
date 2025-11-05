import { useEffect, useState } from "react";
import axios from "axios";
import TopBar from "./TopBar";
import Dashboard from "./Dashboard";

function Home() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://localhost:8080/checkAuth", { withCredentials: true })
            .then((res) => {
                if (!res.data.authenticated) {
                    window.location.href = "http://localhost:5173/login"; // landing login
                } else {
                    setLoading(false);
                }
            })
            .catch(() => {
                window.location.href = "http://localhost:5173/login";
            });
    }, []);

    if (loading) return <h3>Checking Login...</h3>; // avoid flicker

    return (
        <>
            <TopBar />
            <Dashboard />
        </>
    );
}

export default Home;