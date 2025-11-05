function Footer() {

    const iconsA = ["fa-brands fa-x-twitter", "fa-brands fa-square-facebook", "fa-brands fa-instagram", "fa-brands fa-linkedin-in"];
    const iconsB = ["fa-brands fa-youtube", "fa-brands fa-whatsapp", "fa-brands fa-telegram"];

    const footerData = [{ dataName: "Account", linkData: ["Open demat account", "Minor demat account", "NRI demat account", "Commodity", "Dematerialisation", "Fund transfer", "MTF", "Referral program"] },
    { dataName: "Support", linkData: ["Contact us", "Support portal", "How to file a complaints", "Status of your omplaints", "Bulletin", "Circular", "Z-Connect blog", "Downloads"] },
    { dataName: "Company", linkData: ["About", "Philosophy", "Press & media", "Careers", "Zerodha Cares (CSR)", "Zerodha.tech", "Open source"] },
    { dataName: "Quick links", linkData: ["Upcoming IPOs", "Brokerage charges", "Market holidays", "Economic calendar", "Calculators", "Markets", "Sectors"] }];

    const footerBottom = ["NSE", "BSE", "MCX", "Terms & conditions", "Policies & procedures", "Privacy policy", "Disclosure", "For investor's attentation", "Investor charter"];


    return (
        <footer className="mt-5 py-5 px-5 bg-light border-top">
            <div className="row px-4 justify-content-between text-muted">

                <div className="col-3">
                    <img src="media/images/logo.svg" alt="" className="pb-3" style={{ width: "60%" }} />
                    <p style={{ fontSize: "14px" }} >© 2010 - 2025, Zerodha Broking Ltd. All rights reserved.</p>

                    {iconsA.map((icon, idx) => (
                        <a href="" className="footer-link pe-3 fs-5" key={idx}> <i className={icon} /></a>
                    ))}

                    <br /><hr />
                    {iconsB.map((icon, idx) => (
                        <a href="" className="footer-link pe-3 fs-5" key={idx}> <i className={icon} /></a>
                    ))}
                </div>

                {footerData.map((data, idx) => (
                    <div className="col-2" key={idx}>
                        <h5 className="pb-2">{data.dataName}</h5>
                        {data.linkData.map((item, id) => (
                            <p key={id}><a href="" className="footer-link">{item}</a></p>
                        ))}
                    </div>
                ))}

            </div>

            <div className="row mt-5 text-muted px-4" style={{ fontSize: "11px" }}>
                <p>Zerodha Broking Ltd.: Member of NSE, BSE & MCX - SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. - SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href="" className="blue-link">complaints@zerodha.com</a>, for DP related to <a href="" className="blue-link">dp@zerodha.com</a>. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

                <p>Procedure to file a complaint on <a href="" className="blue-link">SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>

                <p> <a href="" className="blue-link">Smart Online Dispute Resolution </a> <b>|</b> <a href="" className="blue-link"> Grievances Redressal Mechanism</a> </p>

                <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>

                <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>

                <p>India's largest broker based on networth as per NSE.<a href="" className="blue-link"> NSE broker factsheet</a></p>

                <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please<a href="" className="blue-link"> create a ticket here</a>.</p>
            </div>

            <div className="mt-4 text-muted d-flex gap-4 justify-content-center">
                {footerBottom.map((item, idx) => (
                    <a href="" className="footer-bottomLink" key={idx}>{item}</a>
                ))}

            </div>

        </footer>
    );
}

export default Footer;
