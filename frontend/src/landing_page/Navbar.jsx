import { Link } from "react-router-dom";

function Navbar() {

  const navElement = [{ label: "Signup", path: "/signup" }, { label: "About", path: "/about" },
  { label: "Products", path: "/products" }, { label: "Pricing", path: "/pricing" }, { label: "Support", path: "/support" }];

  return (
    <nav className="navbar border-bottom p-3 navbar-expand-lg sticky-top" style={{ backgroundColor: "white" }}>
      <div className="container-fluid">
        <Link className="navbar-brand" to={"/"}>
          <img src="media/images/logo.svg" alt="Logo" className="ms-5" style={{ width: "20%" }} />
        </Link>

        <div className="collapse navbar-collapse position-relative" id="navbarScroll">
          <ul className="navbar-nav navbar-nav-scroll align-items-center gap-5" style={{ "--bs-scroll-height": "100px" }}>

            {navElement.map((item, idx) => (
              <li className="nav-item" key={idx}>
                <Link className="navbar-link" aria-current="page" to={item.path}>{item.label}</Link>
              </li>
            ))}

            <li className="nav-item dropdown">
              <a className="navbar-link me-5 fs-5" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="fa-solid fa-bars" />
              </a>

              <ul className="dropdown-menu" style={{ position: "absolute", top: "45px", left: "-150px", minWidth: "180px", }}>
                <li> <Link to={"/signup"} className="dropdown-item"> Signup</Link></li>
                <li> <Link to={"/login"} className="dropdown-item" > Login</Link></li>
              </ul>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
