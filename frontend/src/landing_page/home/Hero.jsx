import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container p-5 ">
      <div className="row text-center text-muted">
        <img src="media/images/homeHero.png" alt="Hero Image" className="w-75 m-auto mb-5" />
        <h2>Invest in everything</h2>
        <p className="fs-5">Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
        <button className="w-auto m-auto btn btn-primary px-4 py-1 mt-4 fs-5"><Link to={"/signup"} className="text-white blue-link">Signup for free</Link></button>
      </div>
    </div>
  );
}

export default Hero;