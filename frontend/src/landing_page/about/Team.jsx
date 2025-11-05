function Team() {
    return (<div className="container mt-5 text-muted pb-5">
        <h4 className="py-5 text-center">People</h4>

        <div className="row justify-content-center">
            <div className="col-4 px-5 text-center">
                <img src="media/images/nithinKamath.jpg" alt="" className="img-fluid rounded-circle" />

                <p className="fw-semibold pt-4">Nithin Kamath</p>
                <p style={{ fontSize: "14px" }}>Founder, CEO</p>
            </div>

            <div className="col-6 px-5">
                <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                </p>
                <p>Playing basketball is his zen.</p>
                
                <p>Connect on <a href="" className="blue-link">Homepage</a> / <a href="" className="blue-link">TradingQnA </a> /
                    <a href="" className="blue-link">Twitter</a></p>
            </div>
        </div>
    </div>);
}

export default Team;