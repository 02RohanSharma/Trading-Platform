function CreateTicket() {

    const supportType = [{ queType: "Account opening", questions: ["Resident individual", "Minor", "Non Resident Indian (NRI)", "Company, Partnership, HUF and LLP", "Glossary"] },
    { queType: "Your Zerodha Account", questions: ["Your Profile", "Account modification", "Client Master Report (CMR) and Depository Participant (Dp)", "Nomination", "Transfer and conversion of securities"] },
    { queType: "Kite", questions: ["IPO", "Trading FAQs", "Margin Trading Facility (MTF) and Margins", "Charts ad orders", "Alerts and Nudges", "General"] },
    { queType: "Funds", questions: ["Add money", "Withdraw money", "Add bank accounts", "eMandates"] },
    { queType: "Console", questions: ["Portfolio", "Corporate Actions", "Funds Statement", "Reports", "Profile", "Segments"] },
    { queType: "Coin", questions: ["Mutual Funds", "National Pension Scheme (NPS)", "Fixed Deposit (FD)", "Features on Coin", "Payments and Orders", "General"] }];

    return (
        <div className="px-5 row pt-5">

            <div className="col-8  accordion accordion-flush">
                {supportType.map((item, idx) => (
                    <div className="accordion-item mt-4 border" key={idx}>
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed fs-5 text-muted fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target={`#${idx}`}>
                                {item.queType}
                            </button>
                        </h2>
                        <div id={idx} className="accordion-collapse collapse">
                            <div className="accordion-body">
                                <ul>
                                    {item.questions.map((que, id) => (
                                        <li className="text-primary" key={id}><a href="" className="blue-link">{que}</a></li>
                                    ))}

                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="col-4 text-muted">
                <div className="row mt-4 px-4 py-3 text-primary ms-4" style={{ backgroundColor: "#ffd5b4ff" }}>
                    <ul>
                        <li><a href="">Latest Intraday leverages and Square-off timings</a></li>
                        <li className="mt-2"><a href="">Electricity Futures contracts expiry - October 2025</a></li>
                    </ul>
                </div>

                <div className="row mt-4 ms-4">
                    <div className="border fw-semibold py-3 px-4" style={{ backgroundColor: "#d3d3d3ce" }}>Quick Links</div>
                    <div className="border py-3 px-4 text-primary">1. <a href="" className="blue-link">Track account opening</a></div>
                    <div className="border py-3 px-4 text-primary">2. <a href="" className="blue-link">Track segment activation</a></div>
                    <div className="border py-3 px-4 text-primary">3. <a href="" className="blue-link">Intraday margins</a></div>
                    <div className="border py-3 px-4 text-primary">4. <a href="" className="blue-link">Kite user manual</a></div>
                    <div className="border py-3 px-4 text-primary">5. <a href="" className="blue-link">Learn how to create a ticket</a></div>
                </div>

            </div>
        </div>
    );
}

export default CreateTicket;