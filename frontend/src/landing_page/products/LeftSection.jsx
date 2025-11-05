function LeftSection({ imageUrl, productName, productDescription, tryDemo, learnMore }) {
    return (<div className="container mt-5 text-muted">

        <div className="row justify-content-between mx-4 pt-5 align-items-center">
            <div className="col-7 text-center">
                <img src={`media/images/${imageUrl}`} alt="" className="img-fluid" />
            </div>

            <div className="col-4 h-100">
                <h4>{productName}</h4>
                <p>{productDescription}</p>

                {tryDemo ? <a href="" className="blue-link pe-5">
                    {tryDemo} <i className="fa-solid fa-arrow-right"></i>
                </a> : null}

                {learnMore ? <a href="" className="blue-link" >
                    {learnMore}<i className="fa-solid fa-arrow-right"></i>
                </a> : null}

                <div className="mt-4">
                    <img src="media/images/googlePlayBadge.svg" alt="Playstore" className="pe-4" />
                    <img src="media/images/appstoreBadge.svg" alt="Appstore" />
                </div>

            </div>


        </div>
    </div>);
}

export default LeftSection;