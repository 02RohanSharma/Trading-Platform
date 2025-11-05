import { Link } from "react-router-dom";

function Stats() {

  const statsData = [{
    heading: "Trust with confidence", info: "That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India's largest broker; contributing to 15% of daily retail exchange volumes in India."
  }, {
    heading: "No spam or gimmicks", info: 'No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. Our philosophies.'
  }, {
    heading: "The Zerodha universe", info: " Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs."
  }, {
    heading: "Do better with money", info: "  With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money."
  },];

  return (
    <div className="container py-5 px-4 mt-5" >
      <div className="row">

        <div className="col-5 pe-5 text-muted">
          <h4>Trust with confidence</h4>
          {statsData.map((item, idx) => (
            <div key={idx}>
              <h5 className="mt-5">{item.heading}</h5>
              <p>{item.info}</p>
            </div>
          ))}
        </div>

        <div className="col-7">
          <img src="media/images/ecosystem.png" alt="Stats image" className="w-100 mb-3 pb-3" />
          <div className="text-center">
            <a href="" className="text-primary text-decoration-none hover-text-dark" >
              Explore our products <i className="fa-solid fa-arrow-right"></i>
            </a>
            <Link to={"/signup"} className="text-primary ms-5 text-decoration-none hover-text-dark" >
              Try Kite demo <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>

      </div>
    </div >
  );
}

export default Stats;
