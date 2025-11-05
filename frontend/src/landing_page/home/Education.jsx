function Education() {
  return (
    <div className="container mt-5">
      <div className="row py-5 px-3">
        <div className="col-5">
          <img
            src="media/images/education.svg"
            alt="Education image"
            className="w-100"
          />
        </div>

        <div className="col-1" />

        <div className="col-6 pt-4 text-muted">
          <h4>Free and open market education</h4>
          <p className="pt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a
            href=""
            className="text-primary text-decoration-none hover-text-dark"
          >
            Varsity <i className="fa-solid fa-arrow-right"></i>
          </a>

          <p className="pt-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a
            href=""
            className="text-primary text-decoration-none hover-text-dark"
          >
            TradingQ&A <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;