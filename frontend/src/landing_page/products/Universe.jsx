import { Link } from "react-router-dom";

function Universe() {

    const universeA = [{ image: "zerodhaFundhouse.png", content: "Our asset management venture that is creating simple and transparent index funds to help you save for your goals." },
    { image: "sensibullLogo.svg", content: "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/ DII, and more." },
    { image: "tijoriLogo.svg", content: "Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more." }];

    const universeB = [{ image: "streakLogo.png", content: "Systematic trading platform that allows you to create and backtest strategies without coding." },
    { image: "smallcaseLogo.png", content: "Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs." },
    { image: "dittoLogo.png", content: "Personalized advice on life and health insurance. No spam and no mis-selling." }];


    return (<div className="container mt-5 pt-5 text-center text-muted">
        <h4>The Zerodha Universe</h4>
        <p>Extend your trading and investment experience even further with our partner platforms</p>

        <div className="row gap-5 justify-content-center mt-5 pt-4">

            {universeA.map((item, idxB) => (
                <div className="col-3 px-4" key={idxB}>
                    <img src={`media/images/${item.image}`} alt={item.image} className="w-75 pb-3" />
                    <p style={{ fontSize: "12px" }}>{item.content}</p>
                </div>
            ))}

        </div>

        <div className="row gap-5 justify-content-center mt-5">

            {universeB.map((item, idxA) => (
                <div className="col-3 px-4" key={idxA}>
                    <img src={`media/images/${item.image}`} alt={item.image} className="w-75 pb-3" />
                    <p style={{ fontSize: "12px" }}>{item.content}</p>
                </div>
            ))}

        </div>

        <button className="w-auto m-auto btn btn-primary px-4 py-1 mt-4 fs-5"><Link to={"/signup"} className="text-white blue-link">Signup for free</Link></button>

    </div>);
}

export default Universe;