import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

function Login() {
    const navigate = useNavigate();
    const [input, setInput] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post("http://localhost:8080/login", input, { withCredentials: true });
            console.log(data);

            const { success, message } = data;
            if (success) {
                handleSuccess(message);
                // setTimeout(() => {
                //     navigate("/");
                // }, 4000);

                setTimeout(() => {
                    window.location.href = "http://localhost:5174"; // Dashboard frontend URL
                }, 1500);

            } else {
                handleError(message);
            }
        } catch (error) {
            console.log(error);
        }
        setInput({
            username: "",
            password: "",
        });
    };

    const handleError = (err) => toast.error(err, {
        position: "bottom-left",
    });
    const handleSuccess = (msg) => toast.success(msg, {
        position: "bottom-left",
    });


    return (<div className="container my-5 offset-3 w-50 pb-5">
        <h1 className="my-5 text-primary">Login Account</h1>
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
                <label htmlFor="username" className="form-label">Username</label>
                <input type="text" id="username" className="form-control" value={input.username} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" id="password" className="form-control" value={input.password} onChange={handleChange} />
            </div>
            <button type="submit" className="btn btn-primary mt-4">Submit</button>

        </form>
        <ToastContainer />
    </div>);
}

export default Login;