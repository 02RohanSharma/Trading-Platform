function Hero() {

    const charges = [{ image: "pricing0.svg", label: "Free equity delivery", description: "All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage." },
    { image: "intradayTrades.svg", label: "Intraday and F&O trades", description: "Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades." },
    { image: "pricing0.svg", label: "Free direct MF", description: "All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges." }
    ];

    return (
        <div className="container mt-5 text-center text-muted">
            <div className="row py-5">
                <h3>Charges</h3>
                <p className="fs-5">List of all charges and taxes</p>
            </div>

            <div className="row">
                {charges.map((item, idx) => (
                    <div className="col-4 p-4">
                        <img src={`media/images/${item.image}`} alt="" className="w-75" />
                        <h3 className="py-3">{item.label}</h3>
                        <p>{item.description}</p>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default Hero;