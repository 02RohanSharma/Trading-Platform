import { Link } from "react-router-dom";

function OpenAccount() {
    return (<div className="container mt-5 py-5 px-4">
        <div className="row text-muted text-center">
            <h3>Open a Zerodha account</h3>
            <p className="pt-3">Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
            <button className="w-auto m-auto btn btn-primary px-4 py-1 mt-4 fs-5"><Link to={"/signup"} className="text-white blue-link">Signup for free</Link></button>
        </div>

    </div>);
}

export default OpenAccount;