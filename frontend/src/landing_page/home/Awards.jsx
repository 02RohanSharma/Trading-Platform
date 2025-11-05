function Awards() {
  return (
    <div className="container mt-5 py-5 px-4">
      <div className="row">
        <div className="col-6">
          <img
            src="media/images/largestBroker.svg"
            alt="Largest Broker"
            style={{ width: "90%" }}
          />
        </div>

        <div className="col-6 text-muted">
          <h2>Largest stock broker in India</h2>
          <p className="pt-2">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row mt-5">
            <div className="col-6">
              <ul>
                <li>Futures & Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds & Govt. Securities</li>
              </ul>
            </div>
          </div>

          <img
            src="media/images/pressLogos.png"
            alt="Press Logos"
            className="w-100 mt-4"
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;