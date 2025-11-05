import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

function Signup() {
    const navigate = useNavigate();
    const [input, setInput] = useState({
        email: "",
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post("http://localhost:8080/signup", input, { withCredentials: true });
            console.log(data);

            const { success, message } = data;
            if (success) {
                handleSuccess(message);
                setTimeout(() => {
                    navigate("/");
                }, 4000);
            } else {
                handleError(message);
            }
        } catch (error) {
            console.log(error);
        }
        setInput({
            ...input,
            email: "",
            password: "",
            username: "",
        });
    };

    const handleError = (err) => toast.error(err, {
        position: "bottom-left",
    });

    const handleSuccess = (msg) => toast.success(msg, {
        position: "bottom-right",
    });


    return (
        <div className="container my-5 offset-3 w-50 pb-5">
            <h1 className="my-5 text-primary">Signup for free</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" value={input.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input type="text" className="form-control" id="username" value={input.username} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" id="password" value={input.password} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-primary mt-4">Submit</button>
            </form>
            <div className="mt-5">
                Already have an account? <Link to={"/login"}>Login</Link>
            </div>
            <ToastContainer />
        </div>
    );
}

export default Signup;