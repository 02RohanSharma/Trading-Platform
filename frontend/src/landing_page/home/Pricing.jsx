function Pricing() {
  return (
    <div className="container mt-5">
      <div className="row py-5 px-4 text-muted">
        <div className="col-5">
          <h4>Unbeatable pricing</h4>
          <p className="mt-4">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a
            href=""
            className="text-primary text-decoration-none hover-text-dark"
          >
            See pricing <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        <div className="col-2"></div>

        <div className="col-5">
          <div className="row text-center h-100 ">
            <div className="col d-flex flex-column h-100 justify-content-center border">
              <h1>₹0</h1>
              <p>Free equity delivery and direct mutual funds</p>
            </div>
            <div className="col d-flex flex-column h-100 justify-content-center border">
              <h1>₹20</h1>
              <p>Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
